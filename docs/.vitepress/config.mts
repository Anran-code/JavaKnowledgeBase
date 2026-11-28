import extendedLessons from './theme/extended-lessons.json'
import stringLessons from './theme/string-arraylist-lessons.json'
import guiLessons from './theme/gui-lessons.json'
import innerLessons from './theme/inner-classes-lessons.json'
import functionalLessons from './theme/functional-lessons.json'
import polymorphismLessons from './theme/polymorphism-lessons.json'
import interfaceLessons from './theme/interface-lessons.json'
import practiceLessons from './theme/practice-lessons.json'
import advancedLessons from './theme/advanced-lessons.json'
import oopLessons from './theme/oop-lessons.json'
import flowLessons from './theme/flow-lessons.json'
import catalog from './theme/catalog.json'
import { defineConfig } from 'vitepress'
const lessons = [
 ['start','从 Hello World 开始'],['types','变量与基本类型'],['casting','自动转换与强制转换'],
 ['methods','方法与 static'],['overload','方法重载'],['input','Scanner 键盘输入'],
 ['random','Math 与随机数'],['arrays','数组与二维数组'],['operators','异或与格式化输出'],['practice','把基础串成一个练习']
]
const extendedSidebar = Object.entries(extendedLessons).reduce((sidebar, [slug, chapter]) => {
 const lessons = chapter.lessons
 sidebar[`/${slug}/`] = [
  {text:'返回总目录',link:'/'},
  {text:chapter.partTitle,link:chapter.partLink},
  {text:chapter.title,items:[{text:'本章导读',link:`/${slug}/`},...lessons.map(lesson=>({text:lesson.title,link:`/${slug}/${lesson.slug}`}))]}
 ]
 return sidebar
}, {} as Record<string, any[]>)
export default defineConfig({
 lang:'zh-CN',title:'安染的 Java 手册',description:'把学过的知识，和自己写过的代码放在一起。',
 cleanUrls:true,lastUpdated:false,srcExclude:['public/**'],
 head:[['link',{rel:'icon',type:'image/svg+xml',href:'/book.svg'}]],
 markdown:{lineNumbers:true},
 vite:{server:{strictPort:true}},
 themeConfig:{
  logo:'/book.svg',siteTitle:'安染的 Java 手册',
  nav:[{text:'总目录',link:'/',activeMatch:'^/$'},{text:'源码索引',link:'/sources'},{text:'整理说明',link:'/about'}],
  sidebar:{
   ...extendedSidebar,
   '/string-arraylist/':[{text:'返回总目录',link:'/'},{text:'常用类与 GUI 分部',link:'/parts/desktop'},{text:'第九章 · String 与 ArrayList',items:[{text:'本章导读',link:'/string-arraylist/'},...stringLessons.map(l=>({text:l.title,link:'/string-arraylist/'+l.slug}))]}],
   '/gui/':[{text:'返回总目录',link:'/'},{text:'常用类与 GUI 分部',link:'/parts/desktop'},{text:'第十章 · GUI 编程',items:[{text:'本章导读',link:'/gui/'},...guiLessons.map(l=>({text:l.title,link:'/gui/'+l.slug}))]}],
   '/inner-classes/':[{text:'返回总目录',link:'/' },{text:'面向对象分部',link:'/parts/oop'},{text:'第七章 · 内部类',items:[{text:'本章导读',link:'/inner-classes/'},...innerLessons.map(l=>({text:l.title,link:'/inner-classes/'+l.slug}))]}],
   '/functional/':[{text:'返回总目录',link:'/' },{text:'面向对象分部',link:'/parts/oop'},{text:'第八章 · 函数式编程',items:[{text:'本章导读',link:'/functional/'},...functionalLessons.map(l=>({text:l.title,link:'/functional/'+l.slug}))]}],
   '/polymorphism/':[{text:'返回总目录',link:'/' },{text:'面向对象分部',link:'/parts/oop'},{text:'专题 · 多态',items:[{text:'本章导读',link:'/polymorphism/'},...polymorphismLessons.map(l=>({text:l.title,link:'/polymorphism/'+l.slug}))]}],
   '/interfaces/':[{text:'返回总目录',link:'/'},{text:'面向对象分部',link:'/parts/oop'},{text:'第五章 · 接口',items:[{text:'本章导读',link:'/interfaces/'},...interfaceLessons.map(l=>({text:l.title,link:'/interfaces/'+l.slug}))]}],
   '/oop-practice/':[{text:'返回总目录',link:'/'},{text:'面向对象分部',link:'/parts/oop'},{text:'第六章 · 面向对象与接口实践',items:[{text:'本章导读',link:'/oop-practice/'},...practiceLessons.map(l=>({text:l.title,link:'/oop-practice/'+l.slug}))]}],
   '/advanced-oop/':[{text:'返回总目录',link:'/'},{text:'面向对象分部',link:'/parts/oop'},{text:'第四章 · 高级面向对象',items:[{text:'本章导读',link:'/advanced-oop/'},...advancedLessons.map(l=>({text:l.title,link:'/advanced-oop/'+l.slug}))]}],
   '/oop/':[{text:'返回总目录',link:'/'},{text:'面向对象分部',link:'/parts/oop'},{text:'第三章 · 面向对象',items:[{text:'本章导读',link:'/oop/'},...oopLessons.map(l=>({text:l.title,link:'/oop/'+l.slug}))]}],
   '/flow/':[{text:'返回总目录',link:'/'},{text:'语言基础',link:'/parts/foundation'},{text:'第二章 · 程序流程控制',items:[{text:'本章导读',link:'/flow/'},...flowLessons.map(l=>({text:l.title,link:'/flow/'+l.slug}))]}],
   '/basics/':[{text:'返回总目录',link:'/'},{text:'语言基础',link:'/parts/foundation'},{text:'第一章 · Java 基础',items:[{text:'本章导读',link:'/basics/'},...lessons.map(([slug,text])=>({text,link:'/basics/'+slug}))]}],
   '/':[{text:'返回总目录',link:'/'},...catalog.map(group=>({text:group.title,link:group.link,collapsed:true,items:group.chapters.map(c=>({text:c.title,link:c.link}))}))]
  },
  outline:{level:[2,3],label:'本页目录'},
  docFooter:{prev:'上一节',next:'下一节'},
  darkModeSwitchLabel:'切换深浅主题',sidebarMenuLabel:'章节目录',returnToTopLabel:'返回顶部',
  search:{provider:'local',options:{
   detailedView:true,
   miniSearch:{options:{tokenize:(text:string)=>Array.from(new Intl.Segmenter('zh',{granularity:'word'}).segment(text), s=>s.segment).filter(s=>s.trim().length>0)},searchOptions:{prefix:true,fuzzy:0.2}},
   translations:{button:{buttonText:'搜索知识点',buttonAriaLabel:'搜索知识点'},modal:{displayDetails:'显示摘要',resetButtonTitle:'清空搜索',backButtonTitle:'返回',noResultsText:'没有找到相关知识点',footer:{selectText:'选择',navigateText:'切换',closeText:'关闭'}}}
  }}
 }
})
