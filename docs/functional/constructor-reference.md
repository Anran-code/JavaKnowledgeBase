---
title: 构造器引用
description: CarFactory 与 Car::new
prev:
  text: 特定类型的实例方法引用
  link: /functional/instance-reference
next:
  text: 函数式编程小结
  link: /functional/summary
---
<ReadingTools chapter="函数式编程" chapterLink="/functional/" />

# 构造器引用

Lambda 只做一件事：按收到的参数创建对象并返回，就可以考虑 `类名::new`。

<SourceCode id="fn-constructor" />

`CarFactory.getCar(String)` 的输入是一个字符串，输出是 Car。`Car(String name)` 正好接收这个字符串并创建 Car，因此这三种写法表达同一行为：

```java
name -> new Car(name)
Car::new
```

源码先写匿名实现类，再写 Lambda，最后写构造器引用。调用 `cf2.getCar("大众")` 才真正创建带名称的 Car。类里还有无参构造方法，但此处目标接口要求一个 `String` 参数，所以匹配的是 `Car(String)`。

构造器引用不只是“少写几个字符”；它把“创建 Car”这个意图直接放在调用处。需要在创建前后添加验证或其他逻辑时，普通 Lambda 往往更容易读。

---
依据：`notes/08函数式编程.md` 与对应 Java 源码。[下载原笔记](/notes/functional.md){download} · [返回本章目录](/functional/)
