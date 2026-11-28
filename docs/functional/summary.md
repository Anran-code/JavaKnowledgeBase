---
title: 函数式编程小结
description: 按行为复杂度选择清楚的写法
prev:
  text: 构造器引用
  link: /functional/constructor-reference
next:
  text: 多态专题
  link: /polymorphism/
---
<ReadingTools chapter="函数式编程" chapterLink="/functional/" />

# 函数式编程小结

| 情况 | 可选写法 | 关键前提 |
| --- | --- | --- |
| 一次性的短行为 | Lambda | 目标类型是函数式接口 |
| 只转调已有静态方法 | `类名::静态方法` | 参数、返回值兼容 |
| 第一个参数调用实例方法 | `类型名::实例方法` | 后续参数能传给该方法 |
| 只按参数创建对象 | `类名::new` | 构造方法与接口方法匹配 |
| 需要较多状态或多种方法 | 有名字的类、匿名内部类 | 可读性优先 |

Lambda 与方法引用都是在给函数式接口的**唯一抽象方法**提供实现。它们没有改变接口、多态或排序的基本机制。

<details><summary>为什么 `Arrays.sort(stu, Stu::compareByAge)` 不会立即调用一次 `compareByAge`？</summary>

这一行传入的是比较行为；排序过程需要比较两个元素时才会调用该方法，通常会调用多次。

</details>

[多态专题](/polymorphism/)会把前面几章反复出现的“左边类型、右边对象”统一梳理。

---
依据：`notes/08函数式编程.md` 与对应 Java 源码。[下载原笔记](/notes/functional.md){download} · [返回本章目录](/functional/)
