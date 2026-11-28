---
title: 继承与访问权限
description: 复用父类成员，分清 private、protected 与包访问
prev:
  text: 本章导读
  link: /advanced-oop/
next:
  text: super 与 this 构造链
  link: /advanced-oop/construction
---
<ReadingTools chapter="高级面向对象" chapterLink="/advanced-oop/" />

# 继承与访问权限

继承表示一种“是”的关系：Teacher 是 People，可以复用父类提供的成员，也能添加自己的技能。

## 从 People 到 Teacher

<SourceCode id="adv-people" />
<SourceCode id="adv-teacher" />

`extends People` 让 Teacher 继承 People 的状态与可访问方法。源码里 `name`、`sex` 是 private：字段仍属于 Teacher 对象中的父类部分，但子类不能直接访问它们；可以使用父类提供的 `getName()`、`setName()`。

Java 类只能直接继承一个父类。判断继承是否合适，要看子类是否真的属于父类所描述的类型，不要仅为了复用几行代码建立不自然的继承关系。

## 访问权限速查

| 修饰符 | 本类 | 同包 | 不同包的子类 | 其他类 |
| --- | --- | --- | --- | --- |
| `private` | 可访问 | 不可访问 | 不可访问 | 不可访问 |
| 不写 | 可访问 | 可访问 | 不可访问 | 不可访问 |
| `protected` | 可访问 | 可访问 | 可访问继承来的成员 | 不可访问 |
| `public` | 可访问 | 可访问 | 可访问 | 可访问 |

跨包子类使用 `protected` 还有访问方式限制，不能凭任意父类对象在外部随意访问。这里先记住：`private` 用公开方法间接访问，`protected` 主要留给继承扩展。

<details><summary>为什么 Teacher 能调用 getName()，却不能直接写 name？</summary>

`getName()` 是可继承的 public 方法；`name` 是 People 的 private 字段，只能由 People 类自己的代码直接访问。

</details>

---
依据：`notes/04高级面向对象.md` 与 `06-advanced-oop`、`07-more-advanced-oop` 实际源码。[下载原笔记](/notes/advanced-oop.md){download} · [返回本章目录](/advanced-oop/)
