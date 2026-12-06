# Change Logs

## master

 - features:
   - `options.merges` for xlsx output: merged cells in SheetJS `!merges` format, for both engines.
   - `options.headerRows`: style leading rows as header ( bold, centered, wrapped ). builtin engine only.
   - `options.freeze`: frozen rows / columns. builtin engine only.
   - `options.colWidths`: column widths, or `auto` to fit header text. builtin engine only.
   - `headerFromPaths(paths)`: multi-level header rows and merges from column paths.
 - tweaks:
   - demo page: multi-level header sample with toggles for each option.
   - tests for freeze, header row heights, sheetjs merges and `toBlob` options.

## v0.6.0

 - features:
   - builtin 0-dependency xlsx writer (`src/xlsx.ls`, bundled into `dist/index.js`).
     minimal OOXML + STORE mode zip, inline strings, no styling.
   - `toXlsx` now returns xlsx bytes (Uint8Array) instead of a SheetJS workbook.
     use `toWorkbook` for the old SheetJS workbook object.
   - `options.sheetName` for xlsx output.
   - `options.engine: 'sheetjs'` to explicitly use the global XLSX (SheetJS) instead
     of the builtin writer.
 - tweaks:
   - breaking: `format: 'auto'` now always outputs xlsx, since the builtin writer is
     always available. use `format: 'csv'` / `'tsv'` for the previous fallback.
   - breaking: `forceText` now defaults to `true` for xlsx output, so values like
     `"00123"` stay text. pass `forceText: false` to keep native number/boolean types.
 - upgrade dependencies


## v0.5.0

 - always throw exception when XLSX fails to convert.


## v0.4.4

 - fix bug: still use xlsx extension when falling back to tsv due to XLSX conversion failure


## v0.4.3

 - fix typo in delimiter option determining


## v0.4.2

 - Add `forceText` option to force all cells in XLSX output to be text type
   - Prevents Excel from automatically converting data types
   - Works with `toXlsx`, `toBlob`, `toHref`, and `download` methods when using XLSX format
   - Usage: `csv4xls.toBlob(data, {format: 'xlsx', forceText: true})`


## v0.4.1

 - Add `toHtml` method to convert data to HTML table format
   - Applies `mso-number-format:'\@'` style to cells to prevent Excel from changing formats
   - Supports configurable table class, cell styling, and header row options
   - Properly escapes HTML special characters in cell content
 - Add new format options to `toBlob` and `download` methods:
   - `format: 'html'` - outputs HTML table with MIME type `text/html` and `.html` extension
   - `format: 'xls-html'` - outputs HTML table with BOM and MIME type `application/vnd.ms-excel` for Excel compatibility with `.xls` extension
   - HTML options can be passed via `options.html` object


## v0.4.0

 - **BREAKING CHANGE**: Add option to choose between comma and tab as delimiter
   - Default delimiter changed to tab (`'\t'`), which creates TSV files
   - File extension now depends on delimiter: `.csv` for comma, `.tsv` for tab
   - MIME type now depends on delimiter: `text/csv` for comma, `text/tab-separated-values` for tab
   - All API methods now accept a `delimiter` parameter
   - `download` API now accepts an `options` object with `delimiter` property
   - Default filename extension changed from `.csv` to `.tsv` when using default delimiter
 - Add support for XLSX format output
   - New `toXlsx` method to convert data to XLSX workbook
   - Add `format` option to `toBlob`, `toHref`, and `download` methods
   - Auto-detect XLSX availability with fallback to CSV/TSV
   - Set appropriate MIME type and file extension based on format
   - Add dependency on SheetJS library (xlsx.js)


## v0.3.0

 - add `toString` api


## v0.2.0

 - further minimize generated js file with mangling and compression
 - rename `csv4xls.js`, `csv4xls.min.js` to `index.js` and `index.min.js`
 - use `csv4xls` name in source
 - make module export simpler.
 - update `main` and `browser` field in `package.json`.
 - upgrade modules
 - patch test code to make it work with upgraded modules
 - release with compact directory structure


## v0.1.0

 - add `download` api for trigger csv download directly.


## v0.0.2

 - quote double quote properly by converting single double quote to double double quote.
 - quote all values when preparing csv strings from array to prevent from unexpected line-break or delimiter char.
 - use CR (carriage Return, \\r) to all replace LF (line feed, \\n) since excel seems prefer \\r over \\n.

