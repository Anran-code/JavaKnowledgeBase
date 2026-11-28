---
title: 多态与转型
description: 父类引用、子类对象，方法与字段的区别
prev:
  text: 方法重写
  link: /advanced-oop/overriding
next:
  text: 银行卡练习复盘
  link: /advanced-oop/cards
---
<ReadingTools chapter="高级面向对象" chapterLink="/advanced-oop/" />

# 多态与转型

**父类引用指向子类对象**时，调用重写后的实例方法，会根据实际对象选择执行版本。

## 你的 Wolf 与 Tortoise

<SourceCode id="adv-animal" />
<SourceCode id="adv-wolf" />
<SourceCode id="adv-poly-test" />

```java
Animal a1 = new Wolf();
a1.run();              // 调用 Wolf.run()
System.out.println(a1.name); // Animal
```

编译器先检查左边的 Animal 有没有 `run()`；运行时实际对象是 Wolf，因此执行 Wolf 重写的方法。字段 `name` 不做这种动态选择，`a1.name` 按引用类型 Animal 读取。要区分“重写的实例方法”和“同名字段”。

## 为什么 go(Animal a) 有扩展性？

`go(Animal a)` 只依赖父类约定并调用 `a.run()`。传入 Wolf 和 Tortoise 都能运行各自的版本；增加新的 Animal 子类时，通常不必修改 go 方法。

`a1.bite()` 无法编译，因为 Animal 类型没有声明 `bite()`。确实需要 Wolf 独有方法时，先判断实际类型，再向下转型：

```java
if (a1 instanceof Wolf) {
    Wolf wolf = (Wolf) a1;
    wolf.bite();
}
```

不检查就把其他动物强转为 Wolf，运行时可能抛 `ClassCastException`。多态专题后面会和接口类型一起继续整理。

---
依据：`notes/04高级面向对象.md` 与 `06-advanced-oop`、`07-more-advanced-oop` 实际源码。[下载原笔记](/notes/advanced-oop.md){download} · [返回本章目录](/advanced-oop/)
