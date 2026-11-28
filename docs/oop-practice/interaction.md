---
title: 显示、选择和输入校验
description: 从序号映射到数组下标
prev:
  text: 多态数组与单例控制器
  link: /oop-practice/controller
next:
  text: 练习复盘与改进
  link: /oop-practice/summary
---
<ReadingTools chapter="面向对象与接口实践" chapterLink="/oop-practice/" />

# 显示、选择和输入校验

主程序先创建四种设备，再显示它们的状态，并让用户输入想控制的序号。

<SourceCode id="home-test" />
<SourceCode id="home-controller" />

`printAllStatus()` 输出从 1 开始的序号；数组下标从 0 开始，所以选择第 `index` 个设备时访问 `devices[index - 1]`。在访问前必须保证 `index > 0 && index <= devices.length`。

`choose()` 先用 `hasNextInt()` 判断输入是否为整数；若不是，`sc.next()` 会消耗掉这次错误输入，否则循环下一次还会遇到同一内容。输入越界则提示后再次循环。

### 一个 Scanner 就够了

当前源码在 `while` 内反复 `new Scanner(System.in)`。这一点在原笔记里已指出：更稳妥的是在入口创建一个 `Scanner`，作为参数传给 `choose()`，由创建它的代码统一管理。下面是改法示意，**不是当前源码**：

```java
Scanner sc = new Scanner(System.in);
smartHomeControl.choose(devices, sc);
```

如果把 `System.in` 交给多个 Scanner，缓冲和关闭时机都更难管理。练习规模虽小，也值得从这里养成明确的资源归属习惯。

---
依据：`notes/06面向对象与接口实践.md` 与 `08-interface` 的实际源码。[下载原笔记](/notes/oop-practice.md){download} · [返回本章目录](/oop-practice/)
