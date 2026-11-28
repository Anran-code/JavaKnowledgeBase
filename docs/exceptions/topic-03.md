---
title: 自定义异常
description: 把业务规则写成明确的异常类型
prev:
  text: 捕获、抛出与声明
  link: /exceptions/topic-02
next:
  text: 抛给上层或在当前层重试
  link: /exceptions/topic-04
---
<ReadingTools chapter="异常" chapterLink="/exceptions/" />

# 自定义异常

## 5.自定义异常：

当现成异常不能清楚表达业务问题时，可以定义异常类。你的年龄练习分别写了两种：

```java
public class AgeIllegalException extends Exception {
    public AgeIllegalException(String message) {
        super(message);
    }
}

public class AgeIllegalRuntimeException extends RuntimeException {
    public AgeIllegalRuntimeException(String message) {
        super(message);
    }
}
```

`super(message)` 把错误信息交给父类保存，之后可以通过 `getMessage()` 取得。

`saveAge(300)` 抛出受检异常，方法声明 `throws AgeIllegalException`，`main()` 用 `catch` 捕获；`saveAge2(300)` 抛出运行时异常，方法不必写 `throws`。你当前的 `main()` 没有捕获 `saveAge2(300)` 的异常，所以运行到这里会以未捕获异常结束。

**记忆方法：先看继承关系，再看处理要求；`throw` 是“抛出来”，`throws` 是“提前声明可能抛出来”。**

### 对照自己的源码

<SourceCode id="exceptions-03" />

---
依据：`notes/11异常.md` 与对应练习源码。[下载原笔记](/notes/exceptions.md){download} · [返回本章目录](/exceptions/)
