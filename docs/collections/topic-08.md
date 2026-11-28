---
title: 集合选型总览
description: 按查找、顺序、去重和排序选型
prev:
  text: 景点统计练习
  link: /collections/topic-07
next:
  text: Stream 流
  link: /streams/
---
<ReadingTools chapter="集合" chapterLink="/collections/" />

# 集合选型总览

## 11.集合大总结与选型比较：

先问自己：数据是**一个个元素**，还是**键值对应关系**？

```text
集合
├── 单列：Collection<E>
│   ├── List<E>：有位置，可重复
│   └── Set<E>：不重复，无索引
└── 双列：Map<K, V>：键 → 值，键不重复
```

| 类型 | 典型实现 | 重复规则 | 顺序规则 | 典型用途 |
| --- | --- | --- | --- | --- |
| `List` | `ArrayList` | 元素可重复 | 保留位置顺序，可按索引访问 | 电影列表、借书记录 |
| `List` | `LinkedList` | 元素可重复 | 保留位置顺序，可从两端操作 | 队列、栈练习 |
| `Set` | `HashSet` | 元素不重复 | 不保证遍历顺序 | 普通去重 |
| `Set` | `LinkedHashSet` | 元素不重复 | 按插入顺序 | 去重且保留加入顺序 |
| `Set` | `TreeSet` | 比较结果为 `0` 时视为重复 | 按元素排序 | 排序且去重 |
| `Map` | `HashMap` | 键不重复，值可重复 | 不保证遍历顺序 | 按键查值、计数 |
| `Map` | `LinkedHashMap` | 键不重复，值可重复 | 默认按键插入顺序 | 按加入顺序展示键值对 |
| `Map` | `TreeMap` | 键比较结果为 `0` 时视为重复 | 按键排序 | 按键排序展示 |

**选择口诀：要位置用 `List`；要去重用 `Set`；要通过键找值用 `Map`。再按是否需要插入顺序或排序，选择普通版、`LinkedHash...` 版或 `Tree...` 版。**

最后区分三个容易混淆的词：

- **有序**：`List` 有元素位置，`LinkedHashSet` / `LinkedHashMap` 保持插入顺序；不等于“自动排序”。
- **排序**：`TreeSet` 排元素，`TreeMap` 排键；比较规则同时影响判重。
- **无序**：`HashSet` / `HashMap` 不承诺迭代顺序，不代表每次打印都必然乱序。

### 对照自己的源码

<SourceCode id="collections-08" />

---
依据：`notes/13集合.md` 与对应练习源码。[下载原笔记](/notes/collections.md){download} · [返回本章目录](/collections/)
