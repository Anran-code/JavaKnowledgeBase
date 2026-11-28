---
title: 特定类型的实例方法引用
description: String::compareToIgnoreCase 的参数映射
prev:
  text: 静态方法引用
  link: /functional/static-reference
next:
  text: 构造器引用
  link: /functional/constructor-reference
---
<ReadingTools chapter="函数式编程" chapterLink="/functional/" />

# 特定类型的实例方法引用

`类型名::实例方法名` 可以让函数式接口的**第一个参数当方法调用者**，剩余参数依次传给这个实例方法。

<SourceCode id="fn-instance" />

```java
(a, b) -> a.compareToIgnoreCase(b)
String::compareToIgnoreCase
```

`Comparator<String>` 接收两个字符串并返回 `int`。第一个 String 成为调用者，第二个 String 作为 `compareToIgnoreCase` 的参数，正好对应。排序仍由 `Arrays.sort()` 完成。

源码注释把需求写成“按首字母升序”，但实际方法会继续比较**整个字符串**，只是忽略大小写。示例数组还包含中文名；比较顺序由 Java 的字符串比较规则决定，不是汉语拼音顺序。网页讲解按代码实际行为说明。

---
依据：`notes/08函数式编程.md` 与对应 Java 源码。[下载原笔记](/notes/functional.md){download} · [返回本章目录](/functional/)
