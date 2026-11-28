---
title: 枚举与固定选项
description: 用 Direction 约束可选值
prev:
  text: final 与单例
  link: /advanced-oop/final-singleton
next:
  text: 抽象类与模板方法
  link: /advanced-oop/abstract
---
<ReadingTools chapter="高级面向对象" chapterLink="/advanced-oop/" />

# 枚举与固定选项

取值范围固定时，枚举让参数只能取这组已声明的值。

## 从整数常量到 Direction

<SourceCode id="adv-direction" />
<SourceCode id="adv-enum-test" />

`move(int direction)` 接收任何整数，必须通过 default 处理无效值；`move2(Direction direction)` 的调用者要传 `Direction.LEFT` 等枚举常量，不能误传整数 5。`Direction` 的每个常量都是该枚举类型的实例。

```java
Direction direction = Direction.LEFT;
System.out.println(direction.name());    // LEFT
System.out.println(direction.ordinal()); // 2，位置从 0 开始
```

`ordinal()` 随声明顺序变化，不适合用作长期保存的业务编号。需要固定编号时应自己定义字段。

当前 `Test2.java` 写了 `case Direction.UP` 等完整名称；项目所用较新 JDK 可以编译，若用 Java 17，应写 `case UP`。原文件还含一个未使用的 import，源码展示保持原样。

---
依据：`notes/04高级面向对象.md` 与 `06-advanced-oop`、`07-more-advanced-oop` 实际源码。[下载原笔记](/notes/advanced-oop.md){download} · [返回本章目录](/advanced-oop/)
