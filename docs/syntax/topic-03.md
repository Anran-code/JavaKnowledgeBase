---
title: StringBuilder
description: 可变字符序列与高频拼接练习
prev:
  text: ASCII 码速查
  link: /syntax/topic-02
next:
  text: 日期时间与格式转换
  link: /syntax/topic-04
---
<ReadingTools chapter="语法与常用 API" chapterLink="/syntax/" />

# StringBuilder

## 3.StringBuilder 字符串拼接：

`StringBuilder` 用于高效地拼接和修改字符串。`String` 创建后内容不能改变；`StringBuilder` 创建后可以不断追加、插入或删除内容。

1.基本使用：

```java
StringBuilder sb = new StringBuilder();

sb.append("Hello");
sb.append(' ');
sb.append("Java");
sb.append('!');

System.out.println(sb); // Hello Java!
```

`append()` 可以添加字符串、字符、数字和布尔值等数据：

```java
StringBuilder sb = new StringBuilder();

sb.append("年龄：");
sb.append(18);
sb.append("，是否成年：");
sb.append(true);

System.out.println(sb); // 年龄：18，是否成年：true
```

2.转换为 `String`：

当需要得到普通字符串时，使用 `toString()`：

```java
StringBuilder sb = new StringBuilder();
sb.append("ABC");

String text = sb.toString();
System.out.println(text); // ABC
```

3.循环拼接：

循环中使用 `String` 的 `+=` 拼接，每次都会产生一个新的字符串。拼接次数较多时，使用 `StringBuilder` 更合适。

验证码练习可以写成：

```java
public static String randomKeyNumber(int len) {
    StringBuilder key = new StringBuilder();

    for (int i = 0; i < len; i++) {
        int num = (int) (Math.random() * 10);
        key.append(num);
    }

    return key.toString();
}
```

4.常用方法：

```java
StringBuilder sb = new StringBuilder("Hello");

sb.append(" Java"); // Hello Java
sb.insert(5, "!");  // Hello! Java，在下标 5 前插入
sb.delete(5, 6);     // Hello Java，删除下标 [5, 6) 的内容
sb.reverse();        // avaJ olleH，反转字符顺序

System.out.println(sb.length()); // 当前字符数量
System.out.println(sb.charAt(0)); // 下标为 0 的字符
```

5.链式调用：

`append()` 等方法会返回当前的 `StringBuilder` 对象，因此可以连续调用。

```java
String result = new StringBuilder()
        .append("姓名：")
        .append("小明")
        .append("，年龄：")
        .append(18)
        .toString();
```

简单总结：固定不变的文本使用 `String`；需要反复拼接或修改文本时使用 `StringBuilder`。

`17-net/src/com/ranan/demo8api/Test2.java` 还演示了循环中反复 `append("abc")`，最后用 `toString()` 得到普通字符串。大量拼接时比在循环里反复写 `s += "abc"` 更合适；但不要为了几次简单拼接都刻意改用 `StringBuilder`。

### 对照自己的源码

<SourceCode id="syntax-03" />

<SourceCode id="syntax-builder-api" />

---
依据：`notes/语法.md` 与对应练习源码。[下载原笔记](/notes/syntax.md){download} · [返回本章目录](/syntax/)
