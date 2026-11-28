---
title: 方法分派与安全转型
description: 编译看左、实例方法运行看右
prev:
  text: 三种运行时多态
  link: /polymorphism/forms
next:
  text: 多态怎样帮助扩展
  link: /polymorphism/design
---
<ReadingTools chapter="多态" chapterLink="/polymorphism/" />

# 方法分派与安全转型

“编译看左，运行看右”只应准确地用在**重写的实例方法**上。

<SourceCode id="adv-animal" />
<SourceCode id="adv-wolf" />
<SourceCode id="adv-poly-test" />

`Animal a = new Wolf()` 后，编译器通过 Animal 类型检查 `a.run()` 是否存在；调用时实际对象是 Wolf，执行 `Wolf.run()`。`a.name` 是字段访问，按左侧 Animal 类型决定；字段没有方法重写那样的动态分派。

`a.bite()` 编译不通过，因为 Animal 没有这个方法。确实需要 Wolf 独有行为时，要检查类型再转换：

<SourceCode id="poly-cast" />

`instanceof Wolf` 成立后，`(Wolf) a` 才能安全调用 `bite()`；强转不会改变对象本身的类型。若实际对象是 Tortoise，错误强转会抛 `ClassCastException`。如果调用方总在强转，值得回头看是否应把共同能力放到父类或接口中。

---
依据：`notes/多态.md` 与对应 Java 源码。[下载原笔记](/notes/polymorphism.md){download} · [返回本章目录](/polymorphism/)
