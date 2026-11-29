---
title: 读取字符与数字
description: 从输入中拆出首字符和后续数字
prev:
  text: 本章导读
  link: /syntax/
next:
  text: ASCII 码速查
  link: /syntax/topic-02
---
<ReadingTools chapter="语法与常用 API" chapterLink="/syntax/" />

# 读取字符与数字

## 1.读取首字符和后续数字：

有些输入由一个字符和后续数字组成，例如：

```text
A1010
```

如果直接使用：

```java
char letter = sc.next().charAt(0);
```

虽然可以得到 `'A'`，但 `next()` 已经读取并消耗了完整的 `"A1010"`，后面的 `1010` 不能再通过 `Scanner` 单独读取。

正确做法是先将完整输入读取为 `String`，再分别取得首字符和剩余部分：

```java
String input = sc.next(); // 输入：A1010

char letter = input.charAt(0);
int number = Integer.parseInt(input.substring(1));

System.out.println(letter); // A
System.out.println(number); // 1010
```

1.`charAt(0)`：

`charAt(下标)` 用于取得字符串中指定位置的字符。字符串下标从 `0` 开始，因此 `charAt(0)` 取得第一个字符。

```java
String input = "A1010";
char letter = input.charAt(0); // A
```

2.`substring(1)`：

`substring(开始下标)` 用于从指定下标开始截取字符串，一直截取到末尾。

```java
String input = "A1010";
String text = input.substring(1); // "1010"
```

下标 `1` 表示跳过第一个字符 `A`，取得后面的所有内容。

也可以指定开始和结束位置：

```java
String input = "A1010";
String text = input.substring(1, 3); // "10"
```

`substring(1, 3)` 的结果包含下标 `1`，但不包含下标 `3`。

3.`Integer.parseInt()`：

`Integer.parseInt()` 可以将只包含整数内容的字符串转换为 `int`。

```java
String text = "1010";
int number = Integer.parseInt(text);
```

如果字符串不是合法整数，例如 `"10x0"`，会抛出 `NumberFormatException` 异常。

4.输入长度检查：

输入至少要包含一个字符和一位数字。若只输入 `A`，调用 `substring(1)` 会得到空字符串，之后转换为整数时会报错。

```java
String input = sc.next();

if (input.length() < 2) {
    System.out.println("输入格式不合法");
    return;
}

char letter = input.charAt(0);
int number = Integer.parseInt(input.substring(1));
```

`return` 写在 `main()` 中时，表示提前正常结束程序。

5.使用场景：

这种写法适合固定格式的输入，例如：

```text
A1010  -> 字符：A，数字：1010
B25    -> 字符：B，数字：25
X999   -> 字符：X，数字：999
```

### 对照自己的源码

<SourceCode id="syntax-01" />

---
依据：`notes/语法.md` 与对应练习源码。[下载原笔记](/notes/syntax.md){download} · [返回本章目录](/syntax/)
