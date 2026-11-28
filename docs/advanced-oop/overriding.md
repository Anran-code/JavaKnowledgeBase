---
title: 方法重写
description: 同名方法如何替换，以及 @Override 的帮助
prev:
  text: super 与 this 构造链
  link: /advanced-oop/construction
next:
  text: 多态与转型
  link: /advanced-oop/polymorphism
---
<ReadingTools chapter="高级面向对象" chapterLink="/advanced-oop/" />

# 方法重写

子类重新实现父类已有的实例方法，叫**方法重写**。调用该方法时，实际对象的类型决定执行哪个版本。

## 动物叫声

<SourceCode id="adv-override" />

`Dog` 的 `cry()` 与 `Animal.cry()` 方法名、参数一致，`@Override` 让编译器检查它确实在重写。`new Dog().cry()` 打印“大狗叫”。

重写方法不能把父类方法的可见性缩小，例如父类 public，子类不能改成 private。private 方法不能被子类重写；构造方法也不参与重写。

## 与重载、字段遮蔽的区别

| 情况 | 判断依据 | 本章例子 |
| --- | --- | --- |
| 重载 | 同名、参数列表不同 | 上章两个 `addMovie()` |
| 重写 | 子类提供父类实例方法的新实现 | Dog 的 `cry()` |
| 字段遮蔽 | 子类声明与父类同名字段 | Son 与 Father 的 `name` |

重写 `toString()` 也是同样的机制：从 Object 继承该方法，再为自己的类提供更有意义的字符串表示。字段即使同名也不是方法重写。

---
依据：`notes/04高级面向对象.md` 与 `06-advanced-oop`、`07-more-advanced-oop` 实际源码。[下载原笔记](/notes/advanced-oop.md){download} · [返回本章目录](/advanced-oop/)
