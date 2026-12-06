# verify the builtin writer by reading the generated file back with sheetjs
# ( devDependency only - the library itself stays 0 dependency ).
require! <[assert]>
XLSX = require \xlsx
csv4xls = require \../dist/index.js

read = (bytes) ->
  wb = XLSX.read bytes, {type: \array}
  sheet: wb.SheetNames.0
  rows: XLSX.utils.sheet_to_json wb.Sheets[wb.SheetNames.0], {header: 1, raw: true}

data = [
  <[name id score flag]>
  ['Alice', '00123', 90, true]
  ['Bob', null, '中文"x"<y>&z', '']
  ['C']
]

# default: everything is text, so leading zeros and long digits survive.
ret = read csv4xls.to-xlsx data
assert.equal ret.sheet, \Sheet1
# skipped cells come back as holes, so compare in json form.
assert.equal JSON.stringify(ret.rows), JSON.stringify [
  <[name id score flag]>
  <[Alice 00123 90 true]>
  ['Bob', null, '中文"x"<y>&z']
  ['C']
]

# forceText: false keeps native number / boolean types.
ret = read csv4xls.to-xlsx data, {force-text: false, sheet-name: 'My Data'}
assert.equal ret.sheet, 'My Data'
assert.deep-equal ret.rows.1, ['Alice', '00123', 90, true]

# columns beyond Z must use two-letter refs.
wide = [["c#i" for i from 0 til 60]]
ret = read csv4xls.to-xlsx wide
assert.equal ret.rows.0.length, 60
assert.equal ret.rows.0[59], \c59

# degenerated inputs shouldn't produce a broken package.
assert.deep-equal read(csv4xls.to-xlsx []).rows, []
assert.throws (-> csv4xls.to-xlsx null), /2D array/

# the whole point of forceText: excel must not reinterpret any of these.
tricky = require \./tricky.ls
assert.equal JSON.stringify(read(csv4xls.to-xlsx tricky).rows), JSON.stringify(tricky)

# multi-level header: merges, header style and frozen rows.
head = [
  ['名稱', '成員', '', '', '']
  ['', '第 1 位', '', '第 2 位', '']
  ['', '姓名', '電話', '姓名', '電話']
  ['A', 'x', '1', 'y', '2']
]
merges = [
  {s: {r: 0, c: 0}, e: {r: 2, c: 0}}
  {s: {r: 0, c: 1}, e: {r: 0, c: 4}}
  {s: {r: 1, c: 1}, e: {r: 1, c: 2}}
  {s: {r: 1, c: 3}, e: {r: 1, c: 4}}
  {s: {r: 2, c: 1}, e: {r: 2, c: 1}}
]
bytes = csv4xls.to-xlsx head, {merges, header-rows: 3, freeze: {row: 3, col: 1}}
wb = XLSX.read bytes, {type: \array, cellStyles: true}
ws = wb.Sheets[wb.SheetNames.0]
# the 1x1 merge is dropped.
assert.deep-equal ws['!merges'], merges.slice(0, 4)
assert.equal ws.B1.v, '成員'
assert.equal ws.D4.v, \y
# empty header cells are still written ( styled ) so merged areas look consistent.
assert.ok ws.C1
assert.ok !ws.F4
# no merges given: no mergeCells element.
assert.ok !XLSX.read(csv4xls.to-xlsx(data), {type: \array}).Sheets.Sheet1['!merges']

# headerFromPaths builds the header rows and merges above.
{rows, merges: hm} = csv4xls.header-from-paths [
  [\名稱], [\成員 '第 1 位' \姓名], [\成員 '第 1 位' \電話], [\成員 '第 2 位' \姓名], [\成員 '第 2 位' \電話]
]
assert.deep-equal rows, head.slice(0, 3)
assert.deep-equal hm.sort((a, b) -> (a.s.r - b.s.r) or (a.s.c - b.s.c)), merges.slice(0, 4)
# same paths are different columns: never merged on their last level.
{rows} = csv4xls.header-from-paths [[\主持人 \姓名], [\主持人 \姓名]]
assert.deep-equal rows, [[\主持人 ''], [\姓名 \姓名]]

# colWidths: auto fits header text ( wide characters count as 2 ), skipping cells merged across columns.
xml = (bytes) ->
  # STORE mode zip: the sheet xml is kept as plain text in the file.
  new TextDecoder!.decode(bytes)
s = xml csv4xls.to-xlsx head, {merges, header-rows: 3, col-widths: \auto}
assert.ok /<col min="1" max="1" width="8"/.test(s), "名稱 -> min width 8"
assert.ok /<col min="2" max="2" width="8"/.test(s), "merged 成員 not counted"
assert.ok !/<cols>/.test(xml csv4xls.to-xlsx head), "no widths by default"
s = xml csv4xls.to-xlsx [['一二三四五六七八九十一二三四五六七八九十一二三']], {col-widths: \auto}
assert.ok /width="40"/.test(s), "capped at 40"

# freeze: frozen pane in sheetViews.
s = xml csv4xls.to-xlsx head, {freeze: {row: 3}}
assert.ok /<pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"\/>/.test(s)
s = xml csv4xls.to-xlsx head, {freeze: {row: 3, col: 1}}
assert.ok /<pane xSplit="1" ySplit="3" topLeftCell="B4" activePane="bottomRight"/.test(s)
assert.ok !/<sheetViews>/.test(xml csv4xls.to-xlsx head), "no pane by default"

# header rows get explicit heights; long text in a narrow column wraps into more lines.
s = xml csv4xls.to-xlsx [['一二三四五六七八九十一二三四五六七八九十'], ['x']], {header-rows: 1, col-widths: [10]}
assert.ok /<row r="1" ht="75" customHeight="1">/.test(s), "text width 40 in column 10 ( 9 usable ) -> 5 lines"
assert.ok /<row r="2">/.test(s), "data rows untouched"

# sheetjs engine: merges only.
global.XLSX = XLSX
ws = XLSX.read(csv4xls.to-xlsx(head, {engine: \sheetjs, merges}), {type: \array}).Sheets.Sheet1
assert.deep-equal ws['!merges'], merges

# to-blob passes options to the xlsx writer; csv / tsv ignore merges.
csv4xls.to-blob head, {format: \xlsx, merges, header-rows: 3}
  .arrayBuffer!
  .then (ab) ->
    ws = XLSX.read(new Uint8Array(ab), {type: \array}).Sheets.Sheet1
    assert.deep-equal ws['!merges'], merges.slice(0, 4)
    csv4xls.to-blob(head, {format: \tsv, merges}).arrayBuffer!
  .then (ab) ->
    txt = new TextDecoder(\utf-16le).decode(ab).replace(/^﻿/, '')
    assert.deep-equal txt.split(/\r?\n/).1.split('\t'), ['""', '"第 1 位"', '""', '"第 2 位"', '""']
    console.log "xlsx: all tests passed."
  .catch (e) -> console.error(e); process.exit 1
