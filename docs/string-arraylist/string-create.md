---
title: String 的创建与不可变
description: 字面量、构造方法和字符编码
prev:
  text: 本章导读
  link: /string-arraylist/
next:
  text: 内容比较与常量池
  link: /string-arraylist/string-compare
---
<ReadingTools chapter="String 与 ArrayList" chapterLink="/string-arraylist/" />

# String 的创建与不可变

`String` 是引用类型，创建后的字符串内容不可变。`toUpperCase()`、`replace()` 等处理方法一般返回新字符串；若要保留结果，必须接收返回值。

<SourceCode id="str-create" />

源码展示了四种创建方式：直接写字面量、`new String(...)`、字符数组和字节数组。日常固定文本通常直接使用字面量；把已有 String 再传给 `new String(...)` 通常没有必要。

```java
String text = "Java";
text.toUpperCase();          // 原 text 仍是 Java
text = text.toUpperCase();   // 现在 text 指向结果 JAVA
```

从 `byte[]` 创建字符串时涉及编码。源码用 `new String(bytes)`，会采用运行环境的默认字符集；需要结果跨机器一致时，明确写 `new String(bytes, StandardCharsets.UTF_8)`。源码里的 `50,60,70,80,90` 是字节数值，不应直接当成“Hello”的字符编码。

字符串对象不可变，不等于变量不能再指向别的字符串。循环中大量追加文本时，前面学过的 `StringBuilder` 更适合。

---
依据：`notes/09String和ArrayList.md` 与对应 Java 源码。[下载原笔记](/notes/string-arraylist.md){download} · [返回本章目录](/string-arraylist/)
