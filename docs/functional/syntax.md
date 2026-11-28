---
title: Lambda 的写法与简化
description: 参数推断、大括号和 return
prev:
  text: 函数式接口与 Lambda
  link: /functional/interface
next:
  text: 排序的三种写法
  link: /functional/sorting
---
<ReadingTools chapter="函数式编程" chapterLink="/functional/" />

# Lambda 的写法与简化

`Comparator<Stu>` 的抽象方法需要两个 `Stu` 参数并返回整数，因而可以用 Lambda 写比较规则。

<SourceCode id="fn-sort" />

同一文件展示了逐步简化：

```java
Arrays.sort(stu, (Stu a, Stu b) -> {
    return Integer.compare(a.getAge(), b.getAge());
});
Arrays.sort(stu, (a, b) -> Integer.compare(a.getAge(), b.getAge()));
```

参数类型要么全部写，要么全部由目标接口推断。只有一个参数且类型省略时，圆括号可省；零个或多个参数都保留圆括号。方法体只有一个**表达式**且要返回结果时，可去掉大括号、`return` 和分号。

当前 `LambdaDemo2` 连续对同一个数组排序三次，是为了展示等价写法，不是业务上要排序三遍。若把示例拆成实际程序，选一种清楚的写法即可。

这个文件导入了上一模块的 `com.ranan.innerclass3.Stu`。单独运行 `10-lambda` 时，需要让编译路径包含 `09-more-advanced-oop2`；同名包的 `method1reference.Stu` 是另一个类。

---
依据：`notes/08函数式编程.md` 与对应 Java 源码。[下载原笔记](/notes/functional.md){download} · [返回本章目录](/functional/)
