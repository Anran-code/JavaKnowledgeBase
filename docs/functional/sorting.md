---
title: 排序的三种写法
description: 匿名内部类、Lambda 与静态方法引用
prev:
  text: Lambda 的写法与简化
  link: /functional/syntax
next:
  text: 静态方法引用
  link: /functional/static-reference
---
<ReadingTools chapter="函数式编程" chapterLink="/functional/" />

# 排序的三种写法

同一个“按年龄升序”的比较规则，三种写法都能交给 `Arrays.sort()`：

| 写法 | 比较规则的位置 | 核心形式 |
| --- | --- | --- |
| 匿名内部类 | 当场写 `compare()` | `new Comparator<Stu>() { ... }` |
| Lambda | 当场写表达式 | `(a, b) -> Integer.compare(...)` |
| 静态方法引用 | 已有静态方法中 | `Stu::compareByAge` |

<SourceCode id="inner-sort" />
<SourceCode id="fn-sort" />
<SourceCode id="fn-static" />
<SourceCode id="fn-stu" />

它们都为 `Comparator<Stu>.compare(Stu, Stu) -> int` 提供比较行为，`Arrays.sort()` 自己负责排序过程。方法引用只在已有方法签名兼容时可用，并不意味着 JVM 在 `Stu::compareByAge` 这一行立刻调用一次方法。

**注意源码中的 `Stu` 有两份**：匿名类与 Lambda 示例用 `innerclass3.Stu`；静态方法引用示例用 `method1reference.Stu`。它们字段相似，但不是同一个 Java 类型。横向比较的是写法和比较规则。

---
依据：`notes/08函数式编程.md` 与对应 Java 源码。[下载原笔记](/notes/functional.md){download} · [返回本章目录](/functional/)
