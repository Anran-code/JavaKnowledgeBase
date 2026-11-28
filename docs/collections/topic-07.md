---
title: 景点统计练习
description: 用 Map 汇总出现次数
prev:
  text: Map 的键值关系
  link: /collections/topic-06
next:
  text: 集合选型总览
  link: /collections/topic-08
---
<ReadingTools chapter="集合" chapterLink="/collections/" />

# 景点统计练习

## 10.综合练习：统计最热门景点

`14-map-stream` 的 `practice/Test` 先生成 80 个景点选择，保存在 `List<String>`；再用 `Map<String, Integer>` 记录每个景点出现的次数：

```java
for (String place : choices) {
    if (!counts.containsKey(place)) {
        counts.put(place, 1);
    } else {
        counts.put(place, counts.get(place) + 1);
    }
}
```

最后遍历 `entrySet()`，用 `max` 和 `maxName` 找到最高票数及景点名。这正是 `Map` 适合做的“**按键累计次数**”场景。这里用 `HashMap`，如果出现票数并列，哪一个景点先被遍历到不保证固定；若题目要求并列都输出，还需要单独处理并列情况。

### 对照自己的源码

<SourceCode id="collections-07" />

---
依据：`notes/13集合.md` 与对应练习源码。[下载原笔记](/notes/collections.md){download} · [返回本章目录](/collections/)
