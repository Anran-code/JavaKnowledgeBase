---
title: 函数式接口与 Lambda
description: 把一段行为交给只有一个抽象方法的接口
prev:
  text: 本章导读
  link: /functional/
next:
  text: Lambda 的写法与简化
  link: /functional/syntax
---
<ReadingTools chapter="函数式编程" chapterLink="/functional/" />

# 函数式接口与 Lambda

函数式接口**只有一个抽象方法**。Lambda 表达式提供的就是这个方法的实现，目标类型仍然是接口。

<SourceCode id="fn-intro" />

`Swim` 的唯一抽象方法是 `swimming()`；`Swim s = () -> { ... };` 用 Lambda 创建一个符合接口要求的对象。`@FunctionalInterface` 不是语法必需，但能让编译器检查接口是否仍满足“一个抽象方法”。默认方法、静态方法不计入这个数量。

同一文件也写了抽象类 `Animal` 的匿名子类。即使抽象类只有一个抽象方法，也不能把它直接换成 Lambda，因为 Lambda 的目标类型必须是函数式接口。

```text
参数列表 -> 方法体
() -> System.out.println("swim")
```

它把行为交给接收 `Swim` 的代码，而不是定义一种新的普通方法。调用 `s.swimming()` 时才执行 Lambda 的方法体。

---
依据：`notes/08函数式编程.md` 与对应 Java 源码。[下载原笔记](/notes/functional.md){download} · [返回本章目录](/functional/)
