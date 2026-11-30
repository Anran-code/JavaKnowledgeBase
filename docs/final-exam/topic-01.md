---
title: 双色球：集合与判奖边界
description: 红蓝球分区、首次失误与修正
prev:
  text: 本章导读
  link: /final-exam/
next:
  text: 囚犯淘汰：顺序与迭代器
  link: /final-exam/topic-02
---
<ReadingTools chapter="期末测试与算法复盘" chapterLink="/final-exam/" />

# 双色球：集合与判奖边界

生成 6 个范围 1～35、互不重复且升序的红球，再生成一个范围 1～15 的蓝球。自己的方案用 `TreeSet` 为红球去重并排序，转成 `ArrayList` 后把蓝球放在下标 6；判奖时必须记住“前六位是红球，最后一位是蓝球”。

## 首次审查：估计 12/15 分

最初在**整张列表**里查找中奖红球，可能把同号的蓝球误算成红球。例如随机红球是 `1、2、3、4、5、6`、蓝球是 `12`，实际命中红球 0 个；旧写法可能报告 1 个，因为中奖红球中也有 `12`。

## 修正后：估计 15/15 分

```java
list.subList(0, 6).stream().anyMatch(s -> s == num)
```

`subList(0, 6)` 不含下标 6，只检查红球；`Integer` 与 `int` 比较时自动拆箱。若只需要判断包含关系，还可以用 `list.subList(0, 6).contains(num)`。蓝球单独比较。固定边界数据复测后结果正确。`getLast()` 在当前 JDK 25 可用；若考试环境是 Java 17，可换成 `get(6)`。

### 对照自己的源码

<SourceCode id="exam-01" />

---
依据：`notes/19期末测试.md`。[下载原笔记](/notes/final-exam.md){download} · [返回本章目录](/final-exam/)
