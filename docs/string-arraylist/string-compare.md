---
title: 内容比较与常量池
description: equals 与 == 到底比较什么
prev:
  text: String 的创建与不可变
  link: /string-arraylist/string-create
next:
  text: 长度、查找与截取
  link: /string-arraylist/string-search
---
<ReadingTools chapter="String 与 ArrayList" chapterLink="/string-arraylist/" />

# 内容比较与常量池

比较字符串内容用 `equals()`；`==` 比较的是两个引用是否指向同一个对象。

<SourceCode id="str-pool" />
<SourceCode id="str-equals" />

源码里 `t1`、`t2` 都写成字面量 `"abc"`，通常引用常量池中的同一个字符串，所以 `t1 == t2` 为 `true`。两个 `new String("abc")` 是不同对象，`t3 == t4` 为 `false`，即使内容相同。

```java
"admin".equals(name)        // 内容相同，且 name 为 null 时也安全
"Java".equalsIgnoreCase("JAVA") // 忽略英文字母大小写
```

当前登录名练习用 `loginName.equals(name)`。由于 `loginName` 固定为非 null 字符串，这里安全。比较用户输入时，若固定字符串写在左边，还能避免输入值为 null 时调用方法出错。

`compareTo()` 与 `compareToIgnoreCase()` 用于顺序比较，返回负数、0、正数；它们与“内容是否相等”的问题不同。

---
依据：`notes/09String和ArrayList.md` 与对应 Java 源码。[下载原笔记](/notes/string-arraylist.md){download} · [返回本章目录](/string-arraylist/)
