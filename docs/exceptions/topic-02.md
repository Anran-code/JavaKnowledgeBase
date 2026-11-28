---
title: 捕获、抛出与声明
description: try-catch、throw 和 throws 分别做什么
prev:
  text: 异常分类与处理责任
  link: /exceptions/topic-01
next:
  text: 自定义异常
  link: /exceptions/topic-03
---
<ReadingTools chapter="异常" chapterLink="/exceptions/" />

# 捕获、抛出与声明

## 3.`try-catch`：在当前地方处理异常

```java
try {
    show2();
} catch (ParseException e) {
    e.printStackTrace();
}
```

`try` 中的代码正常执行时，不进入 `catch`。如果发生匹配的异常，就跳到对应的 `catch`；`try` 中发生异常位置之后的语句不会继续执行。

`ExceptionDemo2` 在 `main()` 中捕获了 `div(10, 0)` 抛出的 `ArithmeticException`，因此可以打印失败信息，然后继续执行后面的“程序结束执行...”。

常见的异常信息方法：

| 写法 | 作用 |
| --- | --- |
| `e.getMessage()` | 获取创建异常时传入的消息 |
| `e.printStackTrace()` | 打印异常类型、消息和调用位置，便于排查问题 |

## 4.`throw` 与 `throws`：

| 关键字 | 写在哪里 | 含义 |
| --- | --- | --- |
| `throw` | 方法体内 | 实际抛出**一个异常对象** |
| `throws` | 方法声明的参数列表后 | 声明方法可能抛出的异常类型，把处理责任交给调用者 |

`ExceptionDemo2.div()` 主动抛出运行时异常：

```java
public static int div(int a, int b) {
    if (b == 0) {
        throw new ArithmeticException("除数不能为零");
    }
    return a / b;
}
```

运行时异常可以只写 `throw`，不写 `catch` 或 `throws`。但这不表示异常被处理了；调用者仍可选择捕获它。

受检异常则必须在**当前方法**用 `try-catch` 捕获，或者在方法声明后写 `throws`。例如 `ExceptionDemo3`：

```java
public static void saveAge(int age) throws AgeIllegalException {
    if (age < 1 || age > 200) {
        throw new AgeIllegalException("年龄非法");
    }
}
```

这里 `throw` 真正抛出异常，`throws` 告诉调用者可能收到 `AgeIllegalException`。`throws` **并没有处理异常**：调用 `saveAge()` 的地方仍需 `catch` 或继续 `throws`。

特别注意：`throw new Exception("出错了")` 抛出的是**受检异常**，因为 `Exception` 本身不是 `RuntimeException`；不能把它当作“运行时异常可以直接抛”的例子。

### 对照自己的源码

<SourceCode id="exceptions-02" />

---
依据：`notes/11异常.md` 与对应练习源码。[下载原笔记](/notes/exceptions.md){download} · [返回本章目录](/exceptions/)
