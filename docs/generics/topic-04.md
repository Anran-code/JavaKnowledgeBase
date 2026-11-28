---
title: 包装类与类型转换
description: 基本类型怎样进入泛型容器
prev:
  text: 通配符及上下限
  link: /generics/topic-03
next:
  text: 集合
  link: /collections/
---
<ReadingTools chapter="泛型" chapterLink="/generics/" />

# 包装类与类型转换

## 7.包装类与泛型：

Java 的泛型类型参数必须是**引用类型**，不能是 `int`、`double` 等基本类型：

```java
// ArrayList<int> wrong = new ArrayList<>(); // 编译错误
ArrayList<Integer> numbers = new ArrayList<>();
```

每种基本类型都有对应的包装类：

| 基本类型 | 包装类 | 基本类型 | 包装类 |
| --- | --- | --- | --- |
| `byte` | `Byte` | `short` | `Short` |
| `int` | `Integer` | `long` | `Long` |
| `float` | `Float` | `double` | `Double` |
| `char` | `Character` | `boolean` | `Boolean` |

你的 `GenericDemo6` 演示了自动装箱和拆箱：

```java
Integer wrapped = 100; // 自动装箱：int → Integer
int number = wrapped;   // 自动拆箱：Integer → int

ArrayList<Integer> list = new ArrayList<>();
list.add(100);           // 自动装箱
int first = list.get(0); // 自动拆箱
```

包装类可以是 `null`；如果拆箱一个 `null`，会抛出 `NullPointerException`。另外，包装对象比较**数值内容**时用 `equals()`（或先拆箱），不要依赖 `==`：

```java
Integer a = Integer.valueOf(100);
Integer b = Integer.valueOf(100);
System.out.println(a == b);      // true：100 在 valueOf 的缓存范围内，但比较的是引用
System.out.println(a.equals(b)); // true，比较数值内容
```

你的示例中 `100` 的两个 `Integer.valueOf()` 结果会复用缓存对象，因此 `==` 为 `true`；这不能推出所有 `Integer` 对象都能用 `==` 比较数值。

## 8.包装类常用转换：

```java
String text = Integer.toString(23); // int → String，结果是 "23"
int value = Integer.parseInt("98"); // String → int，结果是 98
Integer object = Integer.valueOf("98"); // String → Integer
```

`"23" + 1` 是字符串拼接，得到 `"231"`；`Integer.parseInt("23") + 1` 才是数值运算，得到 `24`。如果字符串不是合法整数，`parseInt()` 会抛出运行时异常 `NumberFormatException`，可以结合上一章的异常处理知识给用户提示。

### 对照自己的源码

<SourceCode id="generics-04" />

---
依据：`notes/12泛型.md` 与对应练习源码。[下载原笔记](/notes/generics.md){download} · [返回本章目录](/generics/)
