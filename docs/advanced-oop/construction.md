---
title: super 与 this 构造链
description: 父类先初始化，构造方法之间如何复用
prev:
  text: 继承与访问权限
  link: /advanced-oop/inheritance
next:
  text: 方法重写
  link: /advanced-oop/overriding
---
<ReadingTools chapter="高级面向对象" chapterLink="/advanced-oop/" />

# super 与 this 构造链

创建子类对象时，父类部分要先完成初始化。`super(...)` 调用父类构造方法，`this(...)` 调用本类另一个构造方法。

## 父类没有无参构造时

<SourceCode id="adv-constructor-people" />
<SourceCode id="adv-constructor-teacher" />

`People` 只声明了 `(String, char)` 构造方法，所以 Teacher 必须在构造方法第一条语句调用 `super(name, sex)`。否则编译器尝试补 `super()`，但找不到父类无参构造方法。执行顺序为：先 People 构造，再初始化 Teacher 自己的 `skill`。

`super` 还能访问被子类同名成员遮蔽的父类成员；在 `extends4/Test.java` 中，`this.name` 是 Son 的字段，`super.name` 是 Father 的字段。调用 `super.fun()` 则明确执行父类版本。

<SourceCode id="adv-super" />

## 本类构造方法之间复用

<SourceCode id="adv-brother" />

三个参数的 Student 构造方法通过 `this(name, age, sex, "洪江一中")` 调用四参数版本，集中写入初始化逻辑。`this(...)` 也必须放在构造方法第一条语句，不能在同一个构造方法中再直接写 `super(...)`；它最终调用的构造链仍会先初始化父类。

| 表达式 | 调用对象 | 常见目的 |
| --- | --- | --- |
| `super(...)` | 父类构造方法 | 初始化继承来的部分 |
| `this(...)` | 当前类另一个构造方法 | 复用初始化逻辑、填默认参数 |

---
依据：`notes/04高级面向对象.md` 与 `06-advanced-oop`、`07-more-advanced-oop` 实际源码。[下载原笔记](/notes/advanced-oop.md){download} · [返回本章目录](/advanced-oop/)
