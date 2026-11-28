---
title: 班级数据的两套方案
description: 同一套调用方式，切换统计规则
prev:
  text: 接口类型与多态
  link: /interfaces/polymorphism
next:
  text: 默认、私有与静态方法
  link: /interfaces/method-kinds
---
<ReadingTools chapter="接口" chapterLink="/interfaces/" />

# 班级数据的两套方案

这个练习真正展示了“同一接口，多套算法”。两个实现都接收同一组学生，但计算规则不同。

<SourceCode id="iface-plan1" />
<SourceCode id="iface-plan2" />
<SourceCode id="iface-data-test" />

| 方案 | 全部信息 | 平均分 |
| --- | --- | --- |
| `ClassDataInterImplement1` | 逐个打印 | 所有分数之和 ÷ 人数 |
| `ClassDataInterImplement2` | 逐个打印，附加男女人数 | 去掉一个最高分和一个最低分后再平均 |

当前 10 人数据下，结果分别是 **86.60** 和 **87.38**。`Test` 创建两个实现类对象，并通过同样的接口方法完成输出。这里“可替换”指调用方依赖共同的方法签名，并不表示不同方案的输出必须相同。

### 代码的输入前提

第二套方案直接读取 `students[0]`，并用 `students.length - 2` 作除数，因此数组至少要有 3 人且元素不能为 `null`。性别统计中的 `else` 将所有非 `'男'` 值计作女性，它默认输入只有男、女两种。原代码按原样展示，阅读时要知道这些前提。

---
依据：`notes/05接口.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/interfaces.md){download} · [返回本章目录](/interfaces/)
