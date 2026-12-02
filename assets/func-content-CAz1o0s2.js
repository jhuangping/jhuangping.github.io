import{_ as u}from"./LatticeBlock-CSh5EGw0.js";import{_ as m}from"./LatticeTable-DpzSZIMg.js";import{_}from"./LatticeGrammar-s2eh5KAZ.js";import{_ as d}from"./LatticeScssCode-DnMDdlW7.js";import{_ as f}from"./LatticeHeadline-C4qOb4iX.js";import{r as b,c as w,e as a,k as g,w as t,a as $,b as n,A as s}from"./index-CccOGqcb.js";const y={__name:"func-content",setup(S){const e=b({columns:["參數","說明","範例"],rows:[{cells:["<code>$fa-var</code>","Icon 的 Unicode 字元碼","<code>&#92;f007</code>"]}]});return(k,o)=>{const l=f,p=d,r=_,i=m,c=u;return $(),w("div",null,[a(l,{title:"content",subtitle:"content"}),o[2]||(o[2]=g('<p>主要用於搭配 Icon Font (例如 Font Awesome、Material Icons...)，<br> 將設定檔或參數傳入的 icon 代號 (通常是 Unicode 字元碼) 包裝成 <br> CSS 可用的 <code>content</code> 值，避免手動打斜線或引號 </p><p class="mb:0">功能特色：</p><ul class="mt:0"><li>自動將 Unicode 代碼轉換成合法的 CSS <code>content</code> 字串</li><li>省略每次在 SCSS 中都要手動寫 <code>&quot;\\&quot;f007\\&quot;&quot;</code> 這種繁瑣格式</li><li>預設用雙引號，也可改用單引號</li></ul><hr>',4)),a(c,{label:"參數說明"},{default:t(()=>[a(p,{code:"content()"}),a(r,{code:"content",var:"$fa-var"}),a(i,{columns:e.value.columns,rows:e.value.rows},null,8,["columns","rows"]),o[0]||(o[0]=n("br",null,null,-1))]),_:1}),a(c,{label:"使用範例"},{default:t(()=>[...o[1]||(o[1]=[n("pre",null,[n("code",null,[n("span",{class:"r"},"$useIcons"),s(`: (
  add: `),n("span",{class:"o"},"\\e900"),s(`,
  arrow-left: `),n("span",{class:"o"},"\\e901"),s(`,
  arrow-right: `),n("span",{class:"o"},"\\e902"),s(`,
  arrow-top: `),n("span",{class:"o"},"\\e903"),s(`,
  catalog: `),n("span",{class:"o"},"\\e904"),s(`,
  close: `),n("span",{class:"o"},"\\e905"),s(`,
  delete: `),n("span",{class:"o"},"\\e906"),s(`,
  download: `),n("span",{class:"o"},"\\e907"),s(`,
  edit: `),n("span",{class:"o"},"\\e908"),s(`,
  facebook: `),n("span",{class:"o"},"\\e909"),s(`,
  hook: `),n("span",{class:"o"},"\\e90a"),s(`,
  ig: `),n("span",{class:"o"},"\\e90b"),s(`,
  line: `),n("span",{class:"o"},"\\e90c"),s(`,
  menu: `),n("span",{class:"o"},"\\e90d"),s(`,
  play: `),n("span",{class:"o"},"\\e90e"),s(`,
  search:`),n("span",{class:"o"}," \\e90f"),s(`
  `),n("span",{class:"gy"},"..."),s(`
) `),n("span",{class:"p"},"!default"),s(`;

`),n("span",{class:"p"},"@each"),s(),n("span",{class:"r"},"$name, $glyph"),s(),n("span",{class:"p"},"in"),s(),n("span",{class:"r"},"$useIcons"),s(` {
  `),n("span",{class:"o"},'[data-icon="#{'),n("span",{class:"r"},"$name"),n("span",{class:"o"},'}"]::before'),s(` {
    content: `),n("span",{class:"b"},"content"),s("("),n("span",{class:"r"},"$glyph"),s(`)
  }
}`)])],-1)])]),_:1})])}}};export{y as default};
