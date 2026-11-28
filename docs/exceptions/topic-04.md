---
title: 抛给上层或在当前层重试
description: 选择真正能处理问题的位置
prev:
  text: 自定义异常
  link: /exceptions/topic-03
next:
  text: 项目里怎样处理异常
  link: /exceptions/topic-05
---
<ReadingTools chapter="异常" chapterLink="/exceptions/" />

# 抛给上层或在当前层重试

## 6.处理思路一：向外抛，在合适的边界统一处理

`ExceptionDemo4` 的 `show2()` 负责解析日期，声明 `throws ParseException`；最外层的 `main()` 用 `try-catch` 接住它：

```java
public static void show2() throws ParseException {
    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
    Date date = sdf.parse("2026-10-28 12:00:00");
    System.out.println(date);
}

public static void main(String[] args) {
    try {
        show2();
    } catch (ParseException e) {
        e.printStackTrace();             // 给开发者排查问题
        System.out.println("日期格式错误"); // 给使用者看
    }
}
```

这样底层方法不必决定怎么向用户提示，调用它的上层可以统一记录错误并作出回应。你的 `Demo4` 使用 `catch (Exception e)`，也能捕获 `ParseException`，但这里只知道可能出现 `ParseException` 时，捕获更具体的类型更清晰。另外，当前源码只调用了 `printStackTrace()`，还没有真正输出友好的用户提示。

## 7.处理思路二：捕获后让用户重试

`ExceptionDemo5` 的目标是不断读取定价：输入成功就 `break` 退出循环，输入不合法则捕获异常，提示用户重新输入。

```java
Scanner sc = new Scanner(System.in);
while (true) {
    try {
        double price = sc.nextDouble();
        System.out.println("设置了定价：" + price);
        break; // 成功后结束重试
    } catch (InputMismatchException e) {
        sc.nextLine(); // 消费这次输入的错误内容，避免下次又读到它
        System.out.println("请输入数字");
    }
}
```

这里需要导入 `java.util.Scanner` 和 `java.util.InputMismatchException`。`nextDouble()` 遇到非数字时抛出的 `InputMismatchException` 是**运行时异常**，虽然不强制捕获，但为了让用户重新输入，这里主动 `catch` 它。

你的 `Demo5` 在每次循环中重新创建 `Scanner`，且输入错误后没有消费错误内容，可能反复遇到同一次非法输入，无法顺利重试。更稳妥的做法是**循环外只创建一个 `Scanner`，捕获后跳过错误输入**。普通输入错误通常给用户简短提示即可，不必每次都打印完整堆栈。

### 也可以在 `userInputPrice()` 内部重试

如果希望“读取价格”这个方法自己解决输错的问题，可以把循环和 `try-catch` 一起放进方法里：

```java
public static double userInputPrice() {
    Scanner sc = new Scanner(System.in);
    while (true) {
        System.out.println("请输入定价:");
        try {
            return sc.nextDouble(); // 读对了，直接返回
        } catch (InputMismatchException e) {
            sc.nextLine(); // 丢弃本次错误输入
            System.out.println("请输入数字，重新试一次");
        }
    }
}
```

这样调用者不需要再为**非数字输入**写重试循环，因为这个方法已经能恢复。不要只捕获并打印一句话就结束：返回类型是 `double`，方法仍必须成功返回一个价格，或继续向外抛出异常。

两种思路并不矛盾：**当前层能合理恢复（如重新输入）就处理；不能恢复时，向上交给更合适的调用者处理。**

### 对照自己的源码

<SourceCode id="exceptions-04" />

---
依据：`notes/11异常.md` 与对应练习源码。[下载原笔记](/notes/exceptions.md){download} · [返回本章目录](/exceptions/)
