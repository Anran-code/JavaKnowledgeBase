---
title: 项目里怎样处理异常
description: 用人事、图书与输入场景复盘边界
prev:
  text: 抛给上层或在当前层重试
  link: /exceptions/topic-04
next:
  text: 泛型与包装类
  link: /generics/
---
<ReadingTools chapter="异常" chapterLink="/exceptions/" />

# 项目里怎样处理异常

## 8.项目中一定要处处 `try-catch` 吗？

不需要。判断标准是：**当前这一层能不能妥善处理这个问题？**

| 当前层的情况 | 常见做法 |
| --- | --- |
| 能修复、重试或给用户明确提示 | 在这里 `catch`，采取相应行动 |
| 不知道如何处理，但上层可能知道 | 不在这里捕获，让异常向调用者传播 |
| 只是为了让编译通过而捕获，捕获后什么也不做 | 不推荐，会把问题藏起来 |

在图书系统里可以这样对照：

| 情况 | 当前项目的做法 | 为什么 |
| --- | --- | --- |
| 充值金额输入了文字 | 界面 `catch NumberFormatException` | 界面能提示用户重新输入 |
| 注册参数不合法或用户名重复 | `LibraryData.registerUser()` 抛出 `IllegalArgumentException`；登录界面调用前也先检查 | 数据层守住规则，界面决定如何提示 |
| 库存不足或余额不足，借书不成功 | `rentBook()` 返回 `false` | 这是预期内的业务结果，不一定要抛异常 |

目前注册界面主要通过事先 `if` 检查来提示，**不是**捕获 `registerUser()` 抛出的异常；以后若增加其他注册入口，也要考虑在合适的边界处理这种异常。

**失败不一定要靠异常表示；如果已经抛出异常，也不一定要在抛出的地方捕获。**可以用条件判断或返回值处理预期情况；真正需要捕获时，选择能修复或回应用户的那一层。

例如图书系统的充值输入：界面知道如何提示用户，因此可以在界面事件中捕获数字格式异常；底层方法则不必到处重复写 `try-catch`。

```java
try {
    double amount = Double.parseDouble(input);
    member.topUp(amount);
} catch (NumberFormatException e) {
    JOptionPane.showMessageDialog(this, "请输入数字金额");
}
```

这里的示例只演示异常处理；实际充值时还要检查金额是否大于零等业务条件。像“余额不足”“没有可借库存”这类**预期内的业务结果**，也可以像当前项目那样用 `false` 返回并显示提示，不必一律设计成异常。

### “不在这里捕获”不是“忽略异常”

不捕获表示让异常沿调用链继续向上找处理者。受检异常需要用 `throws` 明确声明；运行时异常即使不写 `throws` 也会自动向上传播。`throws` 只是转交处理责任，不会让错误消失。

如果一直没有人捕获，发生异常的位置以及当前调用链中尚未执行的代码都会被跳过：

```java
static void save(boolean fail) {
    if (fail) {
        throw new IllegalStateException("保存失败");
    }
    System.out.println("保存完成");
}

static void submit() {
    save(true);
    System.out.println("提交完成"); // 不会执行
}
```

若调用 `submit()` 的上层有匹配的 `catch`，程序会跳到那里处理；若最终仍无人捕获，当前线程会因未捕获异常结束。“当前操作中断”**不一定等于整个程序退出**，例如 GUI 窗口可能还在，但这一次按钮操作没有完成。

**总结：受检异常在编译时必须 `catch` 或声明 `throws`；运行时异常没有这项强制要求。项目中不必层层捕获，但不能捕获后假装没事；在能够恢复或回应用户的位置处理，其他层让它向上传递。**

### 对照自己的源码

<SourceCode id="exceptions-05" />

---
依据：`notes/11异常.md` 与对应练习源码。[下载原笔记](/notes/exceptions.md){download} · [返回本章目录](/exceptions/)
