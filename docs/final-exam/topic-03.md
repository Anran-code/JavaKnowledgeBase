---
title: 景点统计：解析与 Map
description: 日期转换、计数、最大值和 noneMatch
prev:
  text: 囚犯淘汰：顺序与迭代器
  link: /final-exam/topic-02
next:
  text: 液体背包：贪心与分支限界
  link: /final-exam/topic-04
---
<ReadingTools chapter="期末测试与算法复盘" chapterLink="/final-exam/" />

# 景点统计：解析与 Map

先按 `#` 拆学生，按逗号拆字段，按 `-` 拆所选景点。编号用 `Long.parseLong()`；时间使用格式 `yyyy-MM-dd HH:mm:ss`，通过 `DateTimeFormatter` 和 `LocalDateTime.parse()` 转换。数据封装成 `Student` 放入列表。

## 计数和找最多的景点

自己的 `Service` 用 `HashMap<String, Integer>` 累计各景点次数。当前代码的 `containsKey()` 加 `if/else` 正确；可选的简写是：

```java
map.merge(attraction, 1, Integer::sum);
```

键不存在就存入 1，已存在就加 1。当前代码先找最大次数，再按次数反查景点；也可以直接找值最大的键值对：

```java
Map.Entry<String, Integer> top = map.entrySet().stream()
        .max(Map.Entry.comparingByValue())
        .orElseThrow();
String attraction = top.getKey();
```

`max()` 返回 `Optional`，因为空集合没有最大值。本题先统计给定数据，结果非空。若多个景点并列第一，当前 `HashMap` 方案只取其中一个，未规定并列时取谁。

未选该景点的学生由 `Arrays.stream(student.getAttractions()).noneMatch(s -> s.equals(attraction))` 筛出，找到匹配项就可停止。给定数据中东湖 3 次、黄鹤楼和归元禅寺各 2 次、木兰文化区 1 次；没有选东湖的是赵敏和灭绝。按题面功能估计 **20/20 分**。`showList()` 每次先清空计数，避免重复调用翻倍；当前 `findMaxAndShow()` 需要先调用 `showList()`。

### 对照自己的源码

<SourceCode id="exam-03" />
<SourceCode id="exam-03-student" />
<SourceCode id="exam-03-service" />

---
依据：`notes/19期末测试.md`。[下载原笔记](/notes/final-exam.md){download} · [返回本章目录](/final-exam/)
