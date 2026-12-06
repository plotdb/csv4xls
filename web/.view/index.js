 (function() { function pug_attr(t,e,n,r){if(!1===e||null==e||!e&&("class"===t||"style"===t))return"";if(!0===e)return" "+(r?t:t+'="'+t+'"');var f=typeof e;return"object"!==f&&"function"!==f||"function"!=typeof e.toJSON||(e=e.toJSON()),"string"==typeof e||(e=JSON.stringify(e),n||-1===e.indexOf('"'))?(n&&(e=pug_escape(e))," "+t+'="'+e+'"'):" "+t+"='"+e.replace(/'/g,"&#39;")+"'"}
function pug_escape(e){var a=""+e,t=pug_match_html.exec(a);if(!t)return e;var r,c,n,s="";for(r=t.index,c=0;r<a.length;r++){switch(a.charCodeAt(r)){case 34:n="&quot;";break;case 38:n="&amp;";break;case 60:n="&lt;";break;case 62:n="&gt;";break;default:continue}c!==r&&(s+=a.substring(c,r)),c=r+1,s+=n}return c!==r?s+a.substring(c,r):s}
var pug_match_html=/["&<>]/;function template(locals) {var pug_html = "", pug_mixins = {}, pug_interp;;
    var locals_for_with = (locals || {});
    
    (function (Array, c, defer, hashfile, libLoader, md5, url, version) {
      pug_html = pug_html + "\u003C!DOCTYPE html\u003E";
if(!libLoader) {
  libLoader = {
    js: {url: {}},
    css: {url: {}},
    root: function(r) { libLoader._r = r; },
    _r: "/assets/lib",
    _v: "",
    version: function(v) { libLoader._v = (v ? "?v=" + v : ""); }
  }
  if(version) { libLoader.version(version); }
}

pug_mixins["script"] = pug_interp = function(os,cfg){
var block = (this && this.block), attributes = (this && this.attributes) || {};
var str = '', urls = [];
if(!Array.isArray(os)) { os = [os]; }
// iterate os
;(function(){
  var $$obj = os;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var o = $$obj[pug_index0];
c = o;
if(typeof(o) == "string") { url = o; c = cfg || {};}
else if(o.url) { url = o.url; }
else { url = libLoader._r + "/" + o.name + "/" + (o.version || 'main') + "/" + (o.path || "index.min.js"); }
if (!libLoader.js.url[url]) {
libLoader.js.url[url] = true;
defer = (typeof(c.defer) == "undefined" ? true : !!c.defer);
if (/^https?:\/\/./.exec(url)) {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", url, true, true)+pug_attr("defer", defer, true, true)+pug_attr("async", !!c.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
else
if (cfg && cfg.pack) {
str = str + ';' + url;
urls.push(url);
}
else {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", url + libLoader._v, true, true)+pug_attr("defer", defer, true, true)+pug_attr("async", !!c.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
}
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var o = $$obj[pug_index0];
c = o;
if(typeof(o) == "string") { url = o; c = cfg || {};}
else if(o.url) { url = o.url; }
else { url = libLoader._r + "/" + o.name + "/" + (o.version || 'main') + "/" + (o.path || "index.min.js"); }
if (!libLoader.js.url[url]) {
libLoader.js.url[url] = true;
defer = (typeof(c.defer) == "undefined" ? true : !!c.defer);
if (/^https?:\/\/./.exec(url)) {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", url, true, true)+pug_attr("defer", defer, true, true)+pug_attr("async", !!c.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
else
if (cfg && cfg.pack) {
str = str + ';' + url;
urls.push(url);
}
else {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", url + libLoader._v, true, true)+pug_attr("defer", defer, true, true)+pug_attr("async", !!c.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
}
    }
  }
}).call(this);

if (cfg && cfg.pack) {
var name = md5(str);
//var filename = "/js/pack/" + name + "." + (typeof(cfg.min) == "undefined" || cfg.min ? "min" : "") + ".js";
var fn = "/assets/bundle/" + name + "." + (typeof(cfg.min) == "undefined" || cfg.min ? "min" : "") + ".js";
hashfile({type: "js", name: name, files: urls, src: locals.filename});
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", fn + libLoader._v, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
};
pug_mixins["css"] = pug_interp = function(os,cfg){
var block = (this && this.block), attributes = (this && this.attributes) || {};
var str = '', urls = [];
if(!Array.isArray(os)) { os = [os]; }
// iterate os
;(function(){
  var $$obj = os;
  if ('number' == typeof $$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var o = $$obj[pug_index1];
c = o;
if(typeof(o) == "string") { url = o; c = cfg || {};}
else if(o.url) { url = o.url; }
else { url = libLoader._r + "/" + o.name + "/" + (o.version || 'main') + "/" + (o.path || "index.min.css"); }
if (!libLoader.css.url[url]) {
libLoader.css.url[url] = true;
if (/^https?:\/\/./.exec(url)) {
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", url, true, true)) + "\u003E";
}
else
if (cfg && cfg.pack) {
str = str + ';' + url;
urls.push(url);
}
else {
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", url + libLoader._v, true, true)) + "\u003E";
}
}
      }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var o = $$obj[pug_index1];
c = o;
if(typeof(o) == "string") { url = o; c = cfg || {};}
else if(o.url) { url = o.url; }
else { url = libLoader._r + "/" + o.name + "/" + (o.version || 'main') + "/" + (o.path || "index.min.css"); }
if (!libLoader.css.url[url]) {
libLoader.css.url[url] = true;
if (/^https?:\/\/./.exec(url)) {
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", url, true, true)) + "\u003E";
}
else
if (cfg && cfg.pack) {
str = str + ';' + url;
urls.push(url);
}
else {
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", url + libLoader._v, true, true)) + "\u003E";
}
}
    }
  }
}).call(this);

if (cfg && cfg.pack) {
var name = md5(str);
//var filename = "/css/pack/" + name + "." + (typeof(cfg.min) == "undefined" || cfg.min ? "min" : "") + ".css";
var fn = "/assets/bundle/" + name + "." + (typeof(cfg.min) == "undefined" || cfg.min ? "min" : "") + ".css";
hashfile({type: "css", name: name, files: urls, src: locals.filename});
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", fn + libLoader._v, true, true)) + "\u003E";
}
};
pug_html = pug_html + "\u003Chtml\u003E\u003Chead\u003E";
pug_mixins["css"]([
      {name: "bootstrap", path: "dist/css/bootstrap.min.css"},
      {name: "@loadingio/bootstrap.ext"}
    ]);
pug_html = pug_html + "\u003C\u002Fhead\u003E\u003Cbody\u003E\u003Cdiv class=\"w-1024 rwd mx-auto my-5\"\u003E\u003Cdiv class=\"mb-4\"\u003E\u003Cp\u003EClick followings to download the sample data in corresponding format of:\u003C\u002Fp\u003E\u003Cul\u003E\u003Cli\u003E\u003Ca ld=\"link\" data-type=\"tsv\" href=\"#\" download=\"output.tsv\"\u003ETSV\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca ld=\"link\" data-type=\"xlsx\" href=\"#\" download=\"output.xlsx\"\u003EXLSX\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca ld=\"link\" data-type=\"xlsx\" data-engine=\"sheetjs\" href=\"#\" download=\"output-sheetjs.xlsx\"\u003EXLSX (SheetJS)\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca ld=\"link\" data-type=\"csv\" href=\"#\" download=\"output.csv\"\u003ECSV\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca ld=\"link\" data-type=\"xls-html\" href=\"#\" download=\"output.xls\"\u003EHTML, in XLS\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mb-4\"\u003E\u003Ch5\u003EMulti-level header\u003C\u002Fh5\u003E\u003Cp class=\"text-muted\"\u003Esample data with nested column paths ( e.g. 團隊成員 \u002F 第 1 筆 \u002F 姓名 ), converted by\n\u003Ccode\u003EheaderFromPaths\u003C\u002Fcode\u003E. toggle options and download to compare.\u003C\u002Fp\u003E\u003Cdiv class=\"mb-2\"\u003E";
// iterate [["merges","merges"],["headerRows","headerRows ( bold, centered )"],["freeze","freeze header rows"],["colWidths","colWidths: auto"]]
;(function(){
  var $$obj = [["merges","merges"],["headerRows","headerRows ( bold, centered )"],["freeze","freeze header rows"],["colWidths","colWidths: auto"]];
  if ('number' == typeof $$obj.length) {
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var o = $$obj[pug_index2];
pug_html = pug_html + "\u003Cdiv class=\"form-check form-check-inline\"\u003E\u003Cinput" + (" class=\"form-check-input\""+" type=\"checkbox\" ld=\"opt\""+pug_attr("data-name", o[0], true, true)+pug_attr("id", "opt-"+o[0], true, true)+pug_attr("checked", true, true, true)) + "\u003E\u003Clabel" + (" class=\"form-check-label\""+pug_attr("for", "opt-"+o[0], true, true)) + "\u003E" + (pug_escape(null == (pug_interp = o[1]) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index2 in $$obj) {
      $$l++;
      var o = $$obj[pug_index2];
pug_html = pug_html + "\u003Cdiv class=\"form-check form-check-inline\"\u003E\u003Cinput" + (" class=\"form-check-input\""+" type=\"checkbox\" ld=\"opt\""+pug_attr("data-name", o[0], true, true)+pug_attr("id", "opt-"+o[0], true, true)+pug_attr("checked", true, true, true)) + "\u003E\u003Clabel" + (" class=\"form-check-label\""+pug_attr("for", "opt-"+o[0], true, true)) + "\u003E" + (pug_escape(null == (pug_interp = o[1]) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cul\u003E\u003Cli\u003E\u003Ca ld=\"nested\" data-type=\"xlsx\" href=\"#\" download=\"nested.xlsx\"\u003EXLSX\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca ld=\"nested\" data-type=\"xlsx\" data-engine=\"sheetjs\" href=\"#\" download=\"nested-sheetjs.xlsx\"\u003EXLSX (SheetJS, merges only)\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca ld=\"nested\" data-type=\"csv\" href=\"#\" download=\"nested.csv\"\u003ECSV ( merges ignored )\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003Cli\u003E\u003Ca ld=\"nested\" data-type=\"tsv\" href=\"#\" download=\"nested.tsv\"\u003ETSV ( merges ignored )\u003C\u002Fa\u003E\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003Cdiv class=\"small text-muted\"\u003Eheader rows \u002F merges:\u003C\u002Fdiv\u003E\u003Cpre class=\"small border p-2\" ld=\"nested-info\"\u003E\u003C\u002Fpre\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mb-4\"\u003E\u003Cdiv\u003EGenerated html fragment:\u003C\u002Fdiv\u003E\u003Ciframe class=\"w-100 border\" ld=\"iframe\"\u003E\u003C\u002Fiframe\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
pug_mixins["script"]([
      {"url": "/assets/lib/csv4xls/dev/index.min.js"},
      {name: "xlsx", path: "dist/xlsx.full.min.js"},
      {name: "proxise"},
      {name: "@loadingio/debounce.js"},
      {name: "@loadingio/ldquery"},
      {name: "ldview"}
    ]);
pug_html = pug_html + "\u003Cscript type=\"module\"\u003Evar content,data,ref$,rows,cols,types,i$,i,line,j$,j,x,len,members,budget,paths,to$,len$,f,nestedRows,res$,k,ms,opts,nested,view;content='隊老\"!!!\"\"請…\"…\"子賽究千以\"不等王把，\"\"\"麼和一\"德一質非，\"招\"她片過\"各，情度亞\"陽立\"目紀\"化館媽答識\"國過個\"長\"時變只與中\"代間氣方\"\"高結局企眼\"畫提這動裡\"\"北，方起\"知參南真業\"突\"眼車識\"細？市時媽\"用都\"是相\"看業。運到\"你改朋\\'太\"還存選造此\"個回力在\\'\"……我動計\"人園原戰去\"\\'，個開業\"劇度假童方\"苦\\'女量地\"的但養用小\"字作\\'會不\"的使快導灣\"，層醫\\'市\"時指時至買\"兒的臉夫\\'\"接，兒相的\"多後空日告\"\\'縣他各放\"不正來不運\"？\\'我灣局\"節場道務要\"或友\\'出自\"。正實的整\"不了毒\\'。\"利全據養我\"報並信務\\'\"約展成裡，\"不集人\"，\"和義合對不\"深電\"火心\"們人越聲就\"是\"臉去它\"適心，治要\"\"歡起不！\"語要多，\"\"識天車他書\"文個大\"…\"…他度就始\"下麼\"首他\"！那中越清\"頭\"腦同任\"半早良在，\"\"服我爸頭\"常度，居\"\"知大系麗片\"……具\"信\"福走功了以\"養滿\"信小\"作場平。知\"把\"科失始\"子操當健戰\"\"在，港筆\"林內狀去\"\"青起以出聲\"是音在\"也\"實。言照導\"經食\"術流\"相是生情書\"真\"放相力\"海有臺成義\"\"。朋他筆\"法他甚，\"\"飛朋文自：\"月風展\"\\'\"師。議工知\"傷大……上\"者準收、怕\"的也裡要汽\"眾，一說種\"，起喜水有\"同戲要，市\"因收取了的\"合次養找問\"夫由處和候\"引星果解爭\"修。';data=[];ref$=[30+Math.ceil(20*Math.random()),15+Math.ceil(10*Math.random())],rows=ref$[0],cols=ref$[1];types=function(){var e,t,n=[];for(e=0,t=cols;e\u003Ct;++e){n.push(e)}return n}().map(function(){if(Math.random()\u003E.5){return\"t\"}else{return\"n\"}});for(i$=0;i$\u003Crows;++i$){i=i$;line=[];for(j$=0;j$\u003Ccols;++j$){j=j$;x=Math.round(Math.random()*content.length\u002F2);len=(ref$=Math.round(Math.random()*(content.length-x-10)\u002F2+5))\u003C20?ref$:20;line.push(types[j]===\"n\"?Math.round(Math.random()*1e3):content.substring(x,x+len))}data.push(line)}members=[[\"周懷恩\",\"0912-000001\",\"技術總監\"],[\"林品瑄\",\"0912-000002\",\"田野統籌\"],[\"王小明\",\"0912-000003\",\"設計\"]];budget=[[\"VPS 定位服務\",18e4],[\"前端開發\",425e3]];paths=[[\"編號\"],[\"計畫名稱\"]];for(i$=1,to$=members.length;i$\u003C=to$;++i$){i=i$;for(j$=0,len$=(ref$=[\"姓名\",\"電話\",\"職稱\"]).length;j$\u003Clen$;++j$){f=ref$[j$];paths.push([\"團隊成員\",\"第 \"+i+\" 筆\",f])}}paths.push([\"預算\",\"總金額\"]);for(i$=1,to$=budget.length;i$\u003C=to$;++i$){i=i$;for(j$=0,len$=(ref$=[\"項目\",\"金額\"]).length;j$\u003Clen$;++j$){f=ref$[j$];paths.push([\"預算\",\"第 \"+i+\" 列\",f])}}res$=[];for(i$=1;i$\u003C=5;++i$){k=i$;ms=members.slice(0,(ref$=4-k%3-1)\u003E1?ref$:1);res$.push([k,\"測試計畫 \"+k].concat(fn$().flatMap(fn1$),[budget.reduce(fn2$,0)],budget.flatMap(fn3$)))}nestedRows=res$;opts={merges:true,headerRows:true,freeze:true,colWidths:true};nested=function(e,t){var n,r,o;n=csv4xls.headerFromPaths(paths),r=n.rows,o=n.merges;return{data:r.concat(nestedRows),options:{format:e,engine:t,merges:opts.merges?o:void 8,headerRows:opts.headerRows?r.length:void 8,freeze:opts.freeze?{row:r.length}:void 8,colWidths:opts.colWidths?\"auto\":void 8}}};console.log(csv4xls.toString(data));console.log(data);view=new ldview({root:document.body,action:{change:{opt:function(e){var t;t=e.node;opts[t.dataset.name]=t.checked;return view.render()}}},handler:{nested:function(e){var t,n,r,o;t=e.node;n=nested(t.dataset.type,t.dataset.engine),r=n.data,o=n.options;if(t._href){URL.revokeObjectURL(t._href)}return t.setAttribute(\"href\",t._href=csv4xls.toHref(r,o))},\"nested-info\":function(e){var t,n,r,o,s;t=e.node;n=nested(\"xlsx\"),r=n.data,o=n.options;s=r.slice(0,csv4xls.headerFromPaths(paths).rows.length);return t.textContent=s.map(function(e){return e.map(function(e){return e||\"·\"}).join(\" | \")}).join(\"\\n\")+\"\\n\\nmerges: \"+(o.merges||[]).map(function(e){return\"(\"+e.s.r+\",\"+e.s.c+\")-(\"+e.e.r+\",\"+e.e.c+\")\"}).join(\" \")},link:function(e){var t,n;t=e.node;n=t.dataset.type;return t.setAttribute(\"href\",csv4xls.toHref(data,{format:n,forceText:true,engine:t.dataset.engine}))},iframe:function(e){var t,n;t=e.node;n=csv4xls.toHtml(data);return t.srcdoc=n}}});function fn$(){var e,t,n=[];for(e=0,t=members.length;e\u003Ct;++e){n.push(e)}return n}function fn1$(e){if(ms[e]){return ms[e]}else{return[\"\",\"\",\"\"]}}function fn2$(e,t){return e+t[1]}function fn3$(e){return e}\u003C\u002Fscript\u003E\u003C\u002Fbody\u003E\u003C\u002Fhtml\u003E";
    }.call(this, "Array" in locals_for_with ?
        locals_for_with.Array :
        typeof Array !== 'undefined' ? Array : undefined, "c" in locals_for_with ?
        locals_for_with.c :
        typeof c !== 'undefined' ? c : undefined, "defer" in locals_for_with ?
        locals_for_with.defer :
        typeof defer !== 'undefined' ? defer : undefined, "hashfile" in locals_for_with ?
        locals_for_with.hashfile :
        typeof hashfile !== 'undefined' ? hashfile : undefined, "libLoader" in locals_for_with ?
        locals_for_with.libLoader :
        typeof libLoader !== 'undefined' ? libLoader : undefined, "md5" in locals_for_with ?
        locals_for_with.md5 :
        typeof md5 !== 'undefined' ? md5 : undefined, "url" in locals_for_with ?
        locals_for_with.url :
        typeof url !== 'undefined' ? url : undefined, "version" in locals_for_with ?
        locals_for_with.version :
        typeof version !== 'undefined' ? version : undefined));
    ;;return pug_html;}; module.exports = template; })() 