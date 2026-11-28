---
title: Stream 流水线
description: 数据源、中间操作与终结操作
prev:
  text: 本章导读
  link: /streams/
next:
  text: 创建流与常见 API
  link: /streams/topic-02
---
<ReadingTools chapter="Stream 流" chapterLink="/streams/" />

# Stream 流水线

## 1.Stream 是什么：

`Stream<T>` 可以理解成**按规则依次处理一批 `T` 类型数据的流水线**，例如：**取得数据 → 筛选 → 转换 → 收集结果**。它强调“对每个元素做什么”，而不是自己写循环管理每一步。

它与 `List` 不同：Stream **不负责长期存放元素，也没有 `add()`、`get(index)` 这类集合操作**。数据来自集合、数组等数据源；中间操作只描述处理规则，通常等终结操作执行时才真正开始读取和处理数据。一个流在终结后不能再用，想重新处理就要从数据源再获取一个流。[Java 官方文档](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/stream/package-summary.html)也把它描述为“数据源 → 中间操作 → 终结操作”的流水线。

可以把 `List` 想成**装数据的盒子**，把 Stream 想成**经过盒子里数据的一条加工线**。加工线不会因为调用了 `filter()` 就自动产生一个新列表；要列表时还需 `collect(...)` 或 `toList()`。

## 2.为什么用 Stream：

`StreamDemo1` 的需求是：从名字列表里找出**姓张且名字为三个字**的人，放进新列表。

传统循环写法：

```java
List<String> result = new ArrayList<>();
for (String name : names) {
    if (name.startsWith("张") && name.length() == 3) {
        result.add(name);
    }
}
```

Stream 写法：

```java
List<String> result = names.stream()
        .filter(name -> name.startsWith("张"))
        .filter(name -> name.length() == 3)
        .collect(Collectors.toList());
```

这两个 `filter()` 相当于连续设置两个筛选条件：必须**同时通过**，才会进入结果。你的示例会得到“张无忌”“张三丰”“张翠山”，不包含只有两个字的“张强”。

`filter()` 接收一个判断条件（`Predicate` 函数式接口）；Lambda 的参数 `name` 是流中当前处理到的元素，返回 `true` 才保留。

## 3.一条流水线的三个部分：

| 部分 | 示例 | 作用 |
| --- | --- | --- |
| 获取流 | `names.stream()` | 从数据源得到 Stream |
| 中间操作 | `filter(...)` | 描述如何处理元素，通常还能继续接其他操作 |
| 终结操作 | `collect(...)`、`count()` | 真正触发处理并产生结果 |

```java
long count = names.stream()
        .filter(name -> name.startsWith("张"))
        .count();
```

中间操作通常是**惰性的**：只写 `filter()` 不会立刻把全部数据筛选完；遇到 `collect()`、`count()` 等终结操作，才开始执行整条流水线。终结后的同一个 Stream 不能再使用，需要从数据源重新获取一个流。

`collect(Collectors.toList())` 收集为 `List`；`count()` 统计元素数量，返回 `long`。筛选不会直接修改原来的 `names` 列表。

### 对照自己的源码

<SourceCode id="streams-01" />

---
依据：`notes/14Stream流.md` 与对应练习源码。[下载原笔记](/notes/streams.md){download} · [返回本章目录](/streams/)
