---
title: 静态方法引用
description: 已有比较方法怎样直接交给 sort
prev:
  text: 排序的三种写法
  link: /functional/sorting
next:
  text: 特定类型的实例方法引用
  link: /functional/instance-reference
---
<ReadingTools chapter="函数式编程" chapterLink="/functional/" />

# 静态方法引用

Lambda 如果只是转调一个已有静态方法，可以用 `类名::静态方法名`。

<SourceCode id="fn-static" />
<SourceCode id="fn-stu" />

`Arrays.sort(stu, Stu::compareByAge)` 要求排序器能传入两个 Stu 并收到 `int`；源码中的 `compareByAge(Stu s1, Stu s2)` 正好符合，内部再比较两人的年龄。

```java
(a, b) -> Stu.compareByAge(a, b)
Stu::compareByAge
```

方法名不是匹配条件的关键；参数如何传入、返回类型是否兼容才重要。方法引用在排序过程中被调用多次，不会在创建引用时就把整个数组排好。

---
依据：`notes/08函数式编程.md` 与对应 Java 源码。[下载原笔记](/notes/functional.md){download} · [返回本章目录](/functional/)
