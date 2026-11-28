---
title: 异常分类与处理责任
description: 受检异常、运行时异常，以及调用者的责任
prev:
  text: 本章导读
  link: /exceptions/
next:
  text: 捕获、抛出与声明
  link: /exceptions/topic-02
---
<ReadingTools chapter="异常" chapterLink="/exceptions/" />

# 异常分类与处理责任

## 1.异常是什么：

异常表示程序运行过程中出现了不正常的情况。例如数组下标越界、除数为零、调用 `null` 对象的方法，或者把不符合格式的字符串解析成日期。

你的 `ExceptionDemo1` 中列出了三种常见运行时异常：

| 异常 | 典型原因 |
| --- | --- |
| `ArrayIndexOutOfBoundsException` | 访问数组范围外的下标 |
| `ArithmeticException` | 整数除以零等非法算术运算 |
| `NullPointerException` | 对 `null` 引用调用方法或访问成员 |

如果异常一直没有被捕获，会沿方法调用链向上传播；最终仍无人处理时，当前线程会因异常结束。

## 2.受检异常和运行时异常：

主要看异常类继承自谁：

```text
Exception
├── RuntimeException → 运行时异常（非受检异常）
└── 其他 Exception 子类 → 受检异常（常称“编译时异常”）
```

| 类型 | 示例 | 编译器要求 |
| --- | --- | --- |
| 受检异常 | `ParseException`、`IOException` | 必须 `catch`，或用 `throws` 继续声明 |
| 运行时异常 | `ArithmeticException`、`NullPointerException` | 可以 `catch` 或声明 `throws`，但都不是必须的 |

“编译时异常”不是说异常在编译时发生。两类异常都可能在**运行时**发生，区别是编译器是否强制你处理或声明。

在 `ExceptionDemo1.show2()` 中，`SimpleDateFormat.parse(str)` 可能抛出受检异常 `ParseException`，所以方法声明了 `throws ParseException`；调用它的 `main()` 则使用 `try-catch` 处理。

### 对照自己的源码

<SourceCode id="exceptions-01" />

---
依据：`notes/11异常.md` 与对应练习源码。[下载原笔记](/notes/exceptions.md){download} · [返回本章目录](/exceptions/)
