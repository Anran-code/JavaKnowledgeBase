---
title: BigDecimal 精确计算
description: 十进制运算、除法精度与舍入
prev:
  text: 日期时间与格式转换
  link: /syntax/topic-04
next:
  text: 类、包与模块导入
  link: /imports/
---
<ReadingTools chapter="语法与常用 API" chapterLink="/syntax/" />

# BigDecimal 精确计算

## 5.BigDecimal：精确十进制计算：

`17-net/src/com/ranan/demo8api/Test3.java` 用 `0.1 + 0.2` 展示 `double` 的二进制浮点表示可能产生精度误差。需要按十进制规则计算金额等数值时，可以使用 `BigDecimal`：

```java
BigDecimal a = BigDecimal.valueOf(0.1);
BigDecimal b = BigDecimal.valueOf(0.2);
BigDecimal sum = a.add(b); // 0.3

BigDecimal quotient = BigDecimal.valueOf(0.1)
        .divide(BigDecimal.valueOf(0.3), 2, RoundingMode.HALF_UP); // 0.33
```

常用方法：`add()` 加、`subtract()` 减、`multiply()` 乘、`divide()` 除；这些方法返回新的 `BigDecimal`，不会修改原对象。`divide(除数, 2, RoundingMode.HALF_UP)` 中的 `2` 表示**保留小数点后两位**，不是“取整”；遇到不能精确表示的除法，应指定精度和舍入规则。

从字符串构造 `new BigDecimal("0.1")` 或使用 `BigDecimal.valueOf(0.1)`，不要直接写 `new BigDecimal(0.1)` 来期待精确的十进制 `0.1`。源码最后调用 `doubleValue()` 是为了转回 `double` 演示输出；若后续仍要求精确计算，应继续保留 `BigDecimal`。

### 对照自己的源码

<SourceCode id="syntax-decimal-api" />

---
依据：`notes/语法.md` 与对应练习源码。[下载原笔记](/notes/syntax.md){download} · [返回本章目录](/syntax/)
