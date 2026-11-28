---
title: Collections 与扑克牌排序
description: Comparable、Comparator 和独立比较器
prev:
  text: 组合操作与接收结果
  link: /streams/topic-03
next:
  text: Stream 使用总结
  link: /streams/topic-05
---
<ReadingTools chapter="Stream 流" chapterLink="/streams/" />

# Collections 与扑克牌排序

## 8.`testdemo`：可变参数和 `Collections`

`ParamDemo1` 的 `int... num` 表示接收零个或多个 `int`；在方法内部，`num` 就是 `int[]`。所以 `sum()`、`sum(1, 2, 3)`、`sum(new int[]{1, 2, 3})` 都能调用同一个方法。一个方法最多只能有一个可变参数，且它必须放在参数列表最后。

`CollectionsDemo2` 用的是集合工具类 `Collections`：

| 方法 | 用途 |
| --- | --- |
| `Collections.addAll(list, "Anran", "Bobo", "Candy")` | 批量向已有集合添加元素，使用了可变参数 |
| `Collections.shuffle(list)` | 打乱列表中元素的顺序，会改变原列表 |
| `Collections.sort(list)` / `list.sort(rule)` | 对列表排序，会改变原列表；后者可传入 `Comparator` |

`Collections` 是工具类，`Collection` 是集合接口，`Collectors` 是 Stream 收集器工具类，名字相近但用途不同。

## 9.`Comparable` 与 `Comparator`：扑克牌排序练习

| 接口 | 实现位置 | 要重写的方法 | 适用情形 |
| --- | --- | --- | --- |
| `Comparable<Card>` | `Card` 类内部 | `compareTo(Card other)` | 牌自身有一个默认顺序 |
| `Comparator<Card>` | 独立的 `CardComparator` 类 | `compare(Card a, Card b)` | 把排序规则与牌的数据分开，或需要多套规则 |

你的扑克牌练习选择了第二种：`Card` 保存点数和花色，`CardComparator` 按**点数优先、花色其次**比较，再在 `Room` 中给三位玩家的手牌分别调用 `sort(new CardComparator())`。规则较长时，独立比较器比把大段 Lambda 写在 `sort()` 里更清楚；规则长短本身并不强制选择哪个接口。

比较结果遵循：负数表示前者小，0 表示按该规则相等，正数表示前者大。`List.sort()` / `Stream.sorted()` **不会因为比较结果为 0 就删除元素**；`TreeSet` 等有序去重集合则会用比较结果判断元素是否重复。因此 `Teacher.compareTo()` 中年龄相同返回 0，并不会让 `List` 排序时自动只剩一个老师。

### 扑克牌练习完整流程

| 类 | 职责 |
| --- | --- |
| `Card` | 保存牌的点数、花色，并用 `toString()` 显示牌面 |
| `CardComparator` | 规定点数 `3`～`2`、大小王及花色的比较顺序 |
| `Room` | 创建 54 张牌、洗牌、发牌、留底牌、给地主加底牌、排序与展示 |
| `Game` | 创建 `Room`，调用 `start()` 开始一局 |

`Room` 用实例代码块初始化牌堆：13 种点数各配 4 种花色，得到 52 张，再加入两张王。`Collections.shuffle(cards)` 打乱原列表；按索引 `i % 3` 轮流发前 51 张，每人先得 17 张。

```java
List<Card> lastCards = cards.subList(cards.size() - 3, cards.size());
a.addAll(lastCards); // 示例中指定 A 为地主，获得 3 张底牌
```

`subList(起始下标, 结束下标)` 左闭右开，这里取最后 3 张。它返回原列表的一段**视图**；`addAll()` 把这三张牌的引用加入 A 的手牌，最终 A 有 20 张，B、C 各 17 张。若以后需要独立的底牌列表，可写 `new ArrayList<>(cards.subList(...))`。

三副手牌分别用 `CardComparator` 排序，再遍历 `players.entrySet()` 输出。`HashMap` 不保证 A、B、C 的打印先后顺序；它不影响各人手牌的内容和排序。本练习目前做到发牌与展示，还没有实现真正的抢地主或出牌规则，代码中直接假设 A 是地主。

### 对照自己的源码

<SourceCode id="streams-04" />

---
依据：`notes/14Stream流.md` 与对应练习源码。[下载原笔记](/notes/streams.md){download} · [返回本章目录](/streams/)
