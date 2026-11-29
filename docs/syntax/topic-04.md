---
title: 日期时间与格式转换
description: Date、LocalDateTime、格式化与字符串解析
prev:
  text: StringBuilder
  link: /syntax/topic-03
next:
  text: BigDecimal 精确计算
  link: /syntax/topic-05
---
<ReadingTools chapter="语法与常用 API" chapterLink="/syntax/" />

# 日期时间与格式转换

## 4.日期时间 API 与字符串转换：

`17-net/src/com/ranan/demo8api/Test1.java` 对比了旧的 `Date` / `SimpleDateFormat` 与 `java.time` 中的 `LocalDateTime` / `DateTimeFormatter`：

```java
Date date = new Date();                         // 旧 API：当前时间
LocalDateTime now = LocalDateTime.now();       // 日期与时间，不含时区
System.out.println(now.getMinute());           // 分钟
System.out.println(now.getDayOfYear());        // 一年中的第几天

DateTimeFormatter formatter =
        DateTimeFormatter.ofPattern("yyyy年MM月dd日 HH:mm:ss EEE a");
String text = now.format(formatter);            // 日期时间 -> String
```

| 方法 | 作用 |
| --- | --- |
| `LocalDateTime.now()` | 获取当前本地日期与时间。 |
| `getMinute()`、`getDayOfYear()` | 读取指定时间字段。 |
| `DateTimeFormatter.ofPattern(...)` | 指定格式规则。 |
| `format(formatter)` | 把日期时间格式化为字符串。 |
| `LocalDateTime.parse(text, formatter)` | 按指定格式把字符串解析成日期时间。 |

期末测试第三题的时间是 `2023-07-22 11:11:12`，日期和时间之间是**空格**，需要显式提供匹配的格式：

```java
String timeText = "2023-07-22 11:11:12";
DateTimeFormatter formatter =
        DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
LocalDateTime selectedAt = LocalDateTime.parse(timeText, formatter);
```

`MM` 表示月份，`mm` 表示分钟，`HH` 表示 24 小时制；格式或日期本身不合法时会抛出 `DateTimeParseException`。`LocalDateTime` 不带时区，适合本题记录的本地选择时间；它与旧的 `Date` 不是同一种类型。

### 对照自己的源码

<SourceCode id="syntax-time-api" />

---
依据：`notes/语法.md` 与对应练习源码。[下载原笔记](/notes/syntax.md){download} · [返回本章目录](/syntax/)
