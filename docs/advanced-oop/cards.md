---
title: 银行卡练习复盘
description: 银卡与金卡如何共享状态、各自计算消费
prev:
  text: 多态与转型
  link: /advanced-oop/polymorphism
next:
  text: final 与单例
  link: /advanced-oop/final-singleton
---
<ReadingTools chapter="高级面向对象" chapterLink="/advanced-oop/" />

# 银行卡练习复盘

这个练习把共同的卡号、卡主、余额和充值放进 Card，把不同等级的消费规则交给子类。

## 三个类如何分工

<SourceCode id="adv-card" />
<SourceCode id="adv-silver" />
<SourceCode id="adv-gold" />

SilverCard 构造时设置 0.9 折扣系数，GoldenCard 设置 0.8；各自重写 `consume(double money)`，计算应付金额、检查余额，成功后扣款并输出结果。金卡在**折后消费额**达到 200 元时提示洗车票。

| 规则 | 银卡 | 金卡 |
| --- | --- | --- |
| 折后应付 | 原价 × 0.9 | 原价 × 0.8 |
| 余额不足 | 不扣款 | 不扣款 |
| 洗车票提示 | 无 | 折后应付 ≥ 200 时提示 |

## 复盘代码设计

`Card.consume()` 目前是空方法体，所以如果直接用 `new Card(...).consume(...)`，调用不会产生消费效果。这里可以理解为练习阶段预留给子类重写的入口；学完抽象类后，可考虑把“必须由子类实现的消费方法”声明为 abstract，但这会让 Card 也必须成为抽象类。

源码中的 `Discount`、`car_id` 等命名按原样保留。命名风格和金额精度还可以继续改进；本章先看清“共享状态 + 不同实现”的结构。重复的余额判断以后也能提取成共同方法。

---
依据：`notes/04高级面向对象.md` 与 `06-advanced-oop`、`07-more-advanced-oop` 实际源码。[下载原笔记](/notes/advanced-oop.md){download} · [返回本章目录](/advanced-oop/)
