---
title: 集合体系与 List、Set
description: 按顺序、重复与索引选择容器
prev:
  text: 本章导读
  link: /collections/
next:
  text: Collection API 与遍历
  link: /collections/topic-02
---
<ReadingTools chapter="集合" chapterLink="/collections/" />

# 集合体系与 List、Set

## 1.集合体系：

`Collection<E>` 是**单列集合**的根接口，规定了添加、删除、判断、遍历等通用操作。`List` 和 `Set` 继承它，具体实现类再提供各自的特点。

```text
Collection<E>（接口）
├── List<E>（接口）
│   ├── ArrayList<E>（实现类）
│   └── LinkedList<E>（实现类）
└── Set<E>（接口）
    ├── HashSet<E>（实现类）
    │   └── LinkedHashSet<E>（实现类）
    └── TreeSet<E>（实现类）
```

这里讨论的是单列集合；存储“键 → 值”的 `Map` 不属于 `Collection` 这棵继承树。

## 2.`List` 与 `Set` 的区别：

| 集合 | 元素顺序 | 重复元素 | 按索引访问 |
| --- | --- | --- | --- |
| `List` | 保留元素的位置顺序 | 允许 | 可以 |
| `Set` | 由具体实现决定 | 不允许 | 不可以 |

`CollectionDemo1` 中，`List<String>` 加入两次 `"Java"` 后，两份都会保留；`Set<String>` 加入两次相同字符串后只保留一份。

代码里的 `list.getFirst()` 读取列表第一个元素；你当前的 JDK 25 支持它。若使用较旧的 JDK，也可以在列表非空时用 `list.get(0)`。

这里的 **`List`“有序”是指元素有先后位置，不是自动按字母或数字排序**。图片中把 `Set` 概括为“无序”，作为入门记忆可以，但更准确地说，`Set` 接口本身**不保证一种统一的迭代顺序**：

| 实现类 | 迭代时的顺序 | 重复元素 | 索引 |
| --- | --- | --- | --- |
| `ArrayList`、`LinkedList` | 按列表中的位置顺序 | 可重复 | 有 |
| `HashSet` | 不保证顺序 | 不重复 | 无 |
| `LinkedHashSet` | 按插入顺序 | 不重复 | 无 |
| `TreeSet` | 默认按自然顺序排序，也可指定比较规则 | 不重复 | 无 |

`Set` 判断“重复”不是看 `toString()` 是否一样；使用自定义对象时，还会涉及 `equals()`、`hashCode()` 或排序比较规则，学到这些实现类时再展开。

### 对照自己的源码

<SourceCode id="collections-01" />

---
依据：`notes/13集合.md` 与对应练习源码。[下载原笔记](/notes/collections.md){download} · [返回本章目录](/collections/)
