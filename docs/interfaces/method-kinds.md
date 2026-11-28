---
title: 默认、私有与静态方法
description: 接口内有方法体时怎样调用
prev:
  text: 班级数据的两套方案
  link: /interfaces/strategies
next:
  text: 多继承与同名冲突
  link: /interfaces/conflicts
---
<ReadingTools chapter="接口" chapterLink="/interfaces/" />

# 默认、私有与静态方法

接口不只能声明抽象方法。你的 `interface4/A.java` 同时练习了三种带方法体的写法。

<SourceCode id="iface-methods" />
<SourceCode id="iface-method-test" />

| 类型 | 写法 | 谁能调用 |
| --- | --- | --- |
| 默认方法 | `default void go()` | 实现类对象，或接口类型引用 |
| 私有方法 | `private void run()` | 只在接口内部 |
| 静态方法 | `static void show()` | `A.show()` |

`b.go()` 进入默认方法，再由 `go()` 调用接口内部的私有 `run()`；`A.show()` 通过接口名调用。`b.show()` 不成立，因为接口静态方法不会作为实现类的实例方法被继承。

默认方法适合给现有接口补充通用行为；实现类仍可以重写。私有方法用于复用接口内部逻辑。私有接口方法需要 Java 9 或更高版本；默认、静态接口方法从 Java 8 开始支持。

---
依据：`notes/05接口.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/interfaces.md){download} · [返回本章目录](/interfaces/)
