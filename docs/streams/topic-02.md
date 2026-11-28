---
title: 创建流与常见 API
description: filter、map、sorted、limit 等
prev:
  text: Stream 流水线
  link: /streams/topic-01
next:
  text: 组合操作与接收结果
  link: /streams/topic-03
---
<ReadingTools chapter="Stream 流" chapterLink="/streams/" />

# 创建流与常见 API

## 4.从不同数据源获取 Stream：

`StreamDemo2` 展示了下面几种方式：

| 数据源 | 写法 | 得到的元素类型 |
| --- | --- | --- |
| 单列集合 `Collection<String>` | `list.stream()` | `String` |
| `Map<String, Integer>` 的键 | `map.keySet().stream()` | `String` |
| `Map<String, Integer>` 的值 | `map.values().stream()` | `Integer` |
| `Map<String, Integer>` 的键值对 | `map.entrySet().stream()` | `Map.Entry<String, Integer>` |
| `String[]` 数组 | `Arrays.stream(arr)` | `String` |
| 给定元素或数组 | `Stream.of("a", "b", "c")`、`Stream.of(arr)` | `String` |

```java
String[] arr = {"a", "b", "c"};
Stream<String> stream = Arrays.stream(arr);
System.out.println(stream.count()); // 3
```

`Map` 本身没有 `stream()` 方法，先通过 `keySet()`、`values()` 或 `entrySet()` 取得对应的集合视图，再调用 `.stream()`。需要同时使用键和值时，通常选择 `entrySet().stream()`。

`Arrays.stream(arr)` 和当前示例中的 `Stream.of(arr)` 都能把 `String[]` 中的三个字符串作为流元素；`Stream.of("a", "b", "c")` 则直接列出要放进流的元素。

## 5.常见 Stream 操作 API：

### 中间操作：仍返回 Stream，可以继续链式调用

| API | 作用 | 例子 |
| --- | --- | --- |
| `filter(predicate)` | 保留满足条件的元素 | `filter(s -> s.length() == 3)` |
| `map(function)` | 把每个元素转换成另一个值 | `map(String::length)`：名字变长度 |
| `distinct()` | 去重 | `distinct()`；对象去重依赖 `equals()`/`hashCode()` |
| `sorted()` | 按自然顺序排序 | `sorted()`；元素需能比较 |
| `sorted(comparator)` | 按指定规则排序 | `sorted(Comparator.reverseOrder())` |
| `limit(n)` | 最多保留前 `n` 个 | `limit(3)` |
| `skip(n)` | 跳过前 `n` 个 | `skip(2)` |
| `flatMap(function)` | 把每个元素变成一个流，再合并为一条流 | 一个句子列表展开成单词流；先认识即可 |

例如把名字按长度排序，再取前三个：

```java
List<String> firstThree = names.stream()
        .sorted(Comparator.comparingInt(String::length))
        .limit(3)
        .collect(Collectors.toList());
```

`map()` 与 `filter()` 不同：`filter()` 决定**留不留**，`map()` 决定**变成什么**。`sorted()`、`distinct()` 等操作可能需要观察多个元素，仍属于中间操作，不会单独触发整条流水线。

```java
List<Integer> lengths = names.stream()
        .map(String::length)
        .toList(); // 每个名字转换成对应的长度
```

### 终结操作：得到结果或执行动作，流随之结束

| API | 结果 | 说明 |
| --- | --- | --- |
| `forEach(action)` | `void` | 对每个元素执行操作；常用来打印，不是收集列表 |
| `count()` | `long` | 统计元素数量 |
| `findFirst()` | `Optional<T>` | 查找第一个元素；流可能为空 |
| `anyMatch(predicate)` | `boolean` | 是否至少有一个元素满足条件 |
| `allMatch(predicate)` | `boolean` | 是否所有元素都满足条件 |
| `noneMatch(predicate)` | `boolean` | 是否没有元素满足条件 |
| `min(comparator)`、`max(comparator)` | `Optional<T>` | 根据比较规则取最小、最大元素 |
| `collect(collector)` | 由收集器决定 | 常用于收集到集合或分组 |
| `toList()` | `List<T>` | 直接收集到一个不可修改的列表（当前 JDK 25 可用） |

`Optional<T>` 表示“可能有一个 `T`，也可能没有”，因此不要在流可能为空时直接调用 `get()`；入门时可用 `orElse(默认值)`：

```java
String first = names.stream()
        .filter(s -> s.startsWith("张"))
        .findFirst()
        .orElse("没找到");

boolean hasShortName = names.stream().anyMatch(s -> s.length() < 3);
```

`findFirst()` 的“第一个”取决于数据源的遍历顺序；若源是 `HashSet`，不要期待它始终对应某个固定元素。

### 常见收集器：配合 `collect()` 使用

| 写法 | 得到什么 |
| --- | --- |
| `collect(Collectors.toList())` | `List<T>`；你在 `StreamDemo1` 已使用 |
| `collect(Collectors.toSet())` | `Set<T>`；去重，具体遍历顺序不保证 |
| `collect(Collectors.joining(", "))` | 把字符串连接成一个字符串 |
| `collect(Collectors.groupingBy(...))` | 按指定规则分组，得到 `Map`；稍后学也可以 |
| `collect(Collectors.toMap(键函数, 值函数))` | 把元素转换成 `Map`；键不能重复，否则会抛异常 |

```java
String joined = names.stream()
        .filter(s -> s.startsWith("张"))
        .collect(Collectors.joining("、"));
```

`toList()` 和 `collect(Collectors.toList())` 都能得到列表，但**不要假定两者得到的列表可修改性相同**：`Stream.toList()` 返回不可修改的列表；`Collectors.toList()` 不承诺具体列表实现及可修改性。[Stream API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/stream/Stream.html)、[Collectors API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/stream/Collectors.html)可查完整方法说明。

### 对照自己的源码

<SourceCode id="streams-02" />

---
依据：`notes/14Stream流.md` 与对应练习源码。[下载原笔记](/notes/streams.md){download} · [返回本章目录](/streams/)
