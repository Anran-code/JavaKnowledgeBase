---
title: 多继承与同名冲突
description: 类优先规则和默认方法冲突处理
prev:
  text: 默认、私有与静态方法
  link: /interfaces/method-kinds
next:
  text: 接口与抽象类怎么选
  link: /interfaces/summary
---
<ReadingTools chapter="接口" chapterLink="/interfaces/" />

# 多继承与同名冲突

接口可以 `extends` 多个接口。一个类 `implements C` 时，也要满足 `C` 从父接口继承的方法。

<SourceCode id="iface-multi" />

源码中的 `C extends A, B`，而 `D` 实现 `show1()`、`show2()`、`show3()`。`D implements A,B,C` 中的 `A,B` 已由 `C` 覆盖，写在这里是重复声明，并非必须。

## 两种真正需要处理的冲突

<SourceCode id="iface-conflicts" />

1. `A1.show()` 返回 `void`，`B1.show()` 返回 `String`，参数却一样；一个类无法同时提供这两种返回类型，所以示例 `C1 extends A1,B1` 被注释掉。
2. `A3`、`B3` 都给出 `default show()`，`C2` 必须重写来消除歧义。它可以自写逻辑，也可以通过 `A3.super.show()`、`B3.super.show()` 指定调用来源。

另一个规则是**类方法优先**：`Dog extends Animal implements A2` 时，`dog.show()` 使用 `Animal.show()`。`Dog.go()` 中显式写 `A2.super.show()` 才调用接口的默认实现。这个规则针对匹配的实例方法；不要只记“同名就一定是冲突”。

---
依据：`notes/05接口.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/interfaces.md){download} · [返回本章目录](/interfaces/)
