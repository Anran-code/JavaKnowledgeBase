---
title: 抽象类与模板方法
description: 共同流程放父类，不同实现交给子类
prev:
  text: 枚举与固定选项
  link: /advanced-oop/enums
next:
  text: 本章总结与自测
  link: /advanced-oop/summary
---
<ReadingTools chapter="高级面向对象" chapterLink="/advanced-oop/" />

# 抽象类与模板方法

抽象类适合提取共同状态或流程，并规定具体子类必须完成的行为。

## Animal 规定叫声

<SourceCode id="adv-abstract-animal" />
<SourceCode id="adv-abstract-dog" />

抽象方法 `cry()` 只有声明，没有方法体；普通子类 Dog 必须实现它。抽象类不能直接 new，但可以作为引用类型：

```java
Animal animal = new Dog();
animal.cry(); // Dog cry
```

有抽象方法的类必须声明为 abstract；抽象类也可以完全没有抽象方法，并且能有字段、普通方法、构造方法。子类若不实现全部尚未实现的抽象方法，也必须继续声明为抽象类。

## 模板方法：固定流程，留出变化点

你原笔记中的作文例子把“开头 → 正文 → 结尾”放在父类 `write()`，把正文 `writeMain()` 留给学生和老师分别实现：

```java
public final void write() {
    printOpening();
    writeMain();
    printEnding();
}
public abstract void writeMain();
```

这是帮助理解的简化示意，**不是当前 `07-more-advanced-oop` 源码中的类**。`final` 保护流程顺序；调用 `writeMain()` 时，运行时仍会选择实际子类的实现。与上一章 `MovieSystem` 对照：抽象类更适合多个同类子类需要共享基础结构、又必须完成指定行为的情况。

---
依据：`notes/04高级面向对象.md` 与 `06-advanced-oop`、`07-more-advanced-oop` 实际源码。[下载原笔记](/notes/advanced-oop.md){download} · [返回本章目录](/advanced-oop/)
