---
title: Map 的键值关系
description: 根据键查值、遍历与排序
prev:
  text: Set 与去重顺序
  link: /collections/topic-05
next:
  text: 景点统计练习
  link: /collections/topic-07
---
<ReadingTools chapter="集合" chapterLink="/collections/" />

# Map 的键值关系

## 9.`Map`：用键找到值

`Map<K, V>` 保存一组组**键 → 值**，例如“用户名 → 年龄”“景点 → 选择人数”。它是双列集合，不继承 `Collection`：

```java
Map<String, Integer> ages = new HashMap<>();
ages.put("Anran", 20);
ages.put("Bobo", 21);
ages.put("Anran", 25); // 同一个键再次 put，替换原来的值
System.out.println(ages.get("Anran")); // 25
```

**键不能重复，值可以重复。**这里的“不重复”只约束键；`put` 已存在的键时覆盖旧值，通常不增加 `size()`。`Map` 没有按数字索引取元素的 `get(index)`；`get(key)` 是**根据键**取值。

| 实现类 | 键的遍历顺序 | 键的判重依据 | 适合场景 |
| --- | --- | --- | --- |
| `HashMap` | 不保证顺序 | `hashCode()`、`equals()` | 按键快速查找，不关心顺序 |
| `LinkedHashMap` | 默认按键的插入顺序 | `hashCode()`、`equals()` | 需要按加入顺序展示 |
| `TreeMap` | 按键的自然顺序或指定比较器排序 | 比较结果为 `0` | 需要按键排序展示 |

`MapDemo1` 用 `LinkedHashMap`，所以替换 `"Anran"` 的值后，它仍处于原来的插入位置。`HashMap` 的一次打印结果不能当作固定顺序；`MapDemo2`、`MapTraverseDemo3` 中注释写的“有序”和示例输出顺序，不是 `HashMap` 的保证。

你的 `HashMap`、`LinkedHashMap` 示例放入了一个 `null` 键和 `null` 值；`TreeMap` 在默认自然排序下不能直接比较 `null` 键。`get(key)` 返回 `null` 时，可能是键不存在，也可能是键存在但值为 `null`，可用 `containsKey(key)` 区分。

### `Map` 常用 API

| 方法 | 用途 |
| --- | --- |
| `put(key, value)` | 添加键值对；键已存在时替换旧值 |
| `get(key)` | 根据键取值；找不到通常返回 `null` |
| `remove(key)` | 删除指定键及其值，返回旧值 |
| `containsKey(key)` | 判断是否包含键 |
| `containsValue(value)` | 判断是否包含值 |
| `size()`、`isEmpty()`、`clear()` | 数量、判空、清空 |
| `keySet()` | 取得所有键的 `Set` 视图 |
| `values()` | 取得所有值的 `Collection` 视图，值可以重复 |
| `entrySet()` | 取得所有键值对的 `Set<Map.Entry<K, V>>` 视图 |

`put()` 返回该键原来的值；若原本没有该键，一般返回 `null`。`keySet()`、`values()`、`entrySet()` 是与原 `Map` 关联的**视图**，不是各自独立复制的一份数据。

### 遍历 `Map`

`MapTraverseDemo3` 练了三种方式：

```java
// 1.先遍历键，再按键取值
for (String key : map.keySet()) {
    System.out.println(key + " : " + map.get(key));
}

// 2.直接遍历键值对；键和值都要用时更直接
for (Map.Entry<String, Integer> entry : map.entrySet()) {
    System.out.println(entry.getKey() + " : " + entry.getValue());
}

// 3.Lambda：forEach 接收两个参数的操作
map.forEach((key, value) -> System.out.println(key + " : " + value));
```

第三种的参数类型是 `BiConsumer<K, V>`，可理解为“接收键和值并执行一次操作”；你的代码还写了匿名内部类版本。遍历 `HashMap` 时，不要依赖键值对的出现顺序。

### `TreeMap` 的自定义键排序

`MapDemo4` 的键是 `Teacher` 对象。可以让 `Teacher implements Comparable<Teacher>` 并重写 `compareTo()`，也可以在创建 `TreeMap` 时传入 `Comparator<Teacher>`。若传入了比较器，就优先采用比较器，不再使用类自身的 `compareTo()`。

和 `TreeSet` 一样，**比较结果为 `0` 的两个键会被视为同一个键**。你的 `Teacher` 只按年龄比较；两位老师年龄相同，即使姓名不同，后一次 `put` 也会替换前一个键对应的值。若需要同时保留，可在年龄相同时继续比较姓名等字段。

注意 `MapDemo4` 第二段虽然创建了 `map1`，后面的 `put()` 和打印却仍使用 `map`，所以目前没有展示第二个比较器的效果；要观察它，需要操作并打印 `map1`。

### 对照自己的源码

<SourceCode id="collections-06" />

---
依据：`notes/13集合.md` 与对应练习源码。[下载原笔记](/notes/collections.md){download} · [返回本章目录](/collections/)
