---
title: 接口类型与多态
description: 左边写接口，右边创建实现类
prev:
  text: 实现多个接口
  link: /interfaces/implementation
next:
  text: 班级数据的两套方案
  link: /interfaces/strategies
---
<ReadingTools chapter="接口" chapterLink="/interfaces/" />

# 接口类型与多态

`接口类型 变量 = new 实现类()` 把调用方限制在接口公开的能力上，具体执行哪份方法则取决于右侧创建的对象。

## 同一个对象可以有多种类型身份

<SourceCode id="iface-types" />

`Student` 既是 `People`，又是 `Driver` 和 `BoyFriend`。练习中的 `Driver`、`BoyFriend` 是空接口，只演示类型关系；它们**没有可调用的业务方法**，所以还不能靠这里的代码观察方法分派。

## 有方法的接口才看得见实际效果

<SourceCode id="iface-contract" />

```java
ClassDataInter data = new ClassDataInterImplement1(students);
data.printAverageScore(); // 执行方案 1
data = new ClassDataInterImplement2(students);
data.printAverageScore(); // 执行方案 2
```

左边的接口决定可以调用 `printAllStudentInfo()` 和 `printAverageScore()`；右边的实现类决定它们怎样执行。切换方案时，调用这两个方法的代码可以不变。接口引用不能直接调用实现类额外声明、接口中没有的方法。

这就是**接口多态**：不同实现类对象都能以同一个接口类型使用。它与上一章的父类多态采用相同的“编译看引用类型，重写方法运行看实际对象”规则。

---
依据：`notes/05接口.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/interfaces.md){download} · [返回本章目录](/interfaces/)
