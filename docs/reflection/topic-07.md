---
title: 反射与代理总结
description: 运行时发现信息与统一处理调用
prev:
  text: JDK 动态代理
  link: /reflection/topic-06
next:
  text: 人事管理系统
  link: /employee/
---
<ReadingTools chapter="单元测试、反射与注解" chapterLink="/reflection/" />

# 反射与代理总结

## 18.本章总结：从发现信息到统一处理调用

这一章的学习路线是：**用测试验证行为 → 用反射在运行时认识和操作类 → 用注解给类或方法留下标记 → 让程序读取标记并决定执行什么 → 用动态代理统一处理接口方法的调用。**

```text
@MyTest 标记方法
    → 反射找到方法并读取注解
    → 按 count 调用方法

调用 UserService 代理的方法
    → InvocationHandler 记录开始时间
    → 反射调用 UserServiceImp 的真实方法
    → 记录耗时并交还原结果
```

| 本章练习 | 关键 API 或语法 | 最重要的区别 |
| --- | --- | --- |
| JUnit 测试 | `@Test`、`Assert.assertEquals` | 打印结果供人看；断言自动检查预期 |
| 认识类 | `.class`、`Class.forName()`、`getClass()` | Class 描述类型，不是业务对象本身 |
| 操作成员 | `Constructor.newInstance()`、`Field.get/set()`、`Method.invoke()` | 取得私有成员与获准访问它是两步 |
| 自定义注解 | `@interface`、`@Target`、`@Retention` | 注解是元数据；执行效果来自读取它的代码 |
| 注解解析 | `isAnnotationPresent()`、`getAnnotation()` | 运行时反射读取需要 `RUNTIME` 保留策略 |
| JDK 动态代理 | `Proxy.newProxyInstance()`、`InvocationHandler` | 代理实现接口并拦截调用，不改写原实现类 |

### 回看自己的三个例子

1. `SaveObjectFrame` 不预先知道 Dog、Student、Teacher 的字段，借助 Class 和 Field 统一读取对象；私有字段在访问前需要 `setAccessible(true)`。
2. `AnnotationDemo4` 遍历方法，只有标了 `@MyTest` 的方法才执行，次数由注解的 `count` 决定。注解负责提供信息，反射负责真正调用。
3. `demo5proxy2` 把三个业务方法重复的计时代码集中到一个处理器中。通过 `UserService` 接口使用代理，真实业务仍由 `UserServiceImp` 完成，`selectUsers()` 的返回值要原样传回。

### 最容易弄错的边界

- 测试通过只证明当前断言成立，还要检查断言是否符合需求，例如 `getMaxIndex()` 返回的是长度还是最大下标。
- `getDeclaredField()` 能找到 private 字段，但 `field.get()` 仍可能因访问权限失败；`setAccessible(true)` 也受模块封装等限制。
- 注解本身不会自动执行方法；没有设置 `RetentionPolicy.RUNTIME` 的自定义注解，不能按本章方式在运行时读取。
- JDK 代理能作为它实现的接口使用，不能强转成原实现类，也不能通过它调用原类独有的业务方法。
- `method.invoke(obj, args)` 的对象要是真实对象；代理还要返回这个调用的结果。当前耗时统计只覆盖正常结束的调用。

最值得记住的两句话：**反射让程序在运行时处理原本不知道的类型和成员；注解说明“处理谁、怎样处理”，动态代理则为接口调用提供统一的处理入口。**

### 对照自己的源码

<SourceCode id="reflection-07" />

---
依据：`notes/18反射与注解.md` 与对应练习源码。[下载原笔记](/notes/reflection.md){download} · [返回本章目录](/reflection/)
