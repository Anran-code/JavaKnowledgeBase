---
title: 事件监听与排序比较器
description: 匿名内部类作为方法参数
prev:
  text: 匿名子类与匿名实现类
  link: /inner-classes/anonymous
next:
  text: 宠物训练综合练习
  link: /inner-classes/pets
---
<ReadingTools chapter="内部类" chapterLink="/inner-classes/" />

# 事件监听与排序比较器

把匿名实现类对象交给别的方法，常见于“以后发生某事再调用”的事件监听，也常见于“排序时按这个规则比较”的比较器。

## 点击按钮时再执行

<SourceCode id="inner-listener" />

`addActionListener(...)` 注册了一个 `ActionListener` 实现对象。注册时不会执行 `actionPerformed()`；用户点击按钮，Swing 才回调它。

## 排序时反复比较

<SourceCode id="inner-sort" />
<SourceCode id="inner-stu" />

`Arrays.sort(stu, new Comparator<Stu>() { ... })` 把比较规则交给排序方法。`compare()` 返回负数、零、正数，分别表示第一个元素排前面、两者比较相等、第一个元素排后面。当前代码用 `Integer.compare(o1.getAge(), o2.getAge())`，因此按年龄升序；`Stu.toString()` 让排序结果可以直接打印。相同年龄的两名学生比较结果为 0，代码没有额外指定同年龄内的顺序。

下一章会把这里的比较器改写成 Lambda 和方法引用。

---
依据：`notes/07内部类.md` 与对应 Java 源码。[下载原笔记](/notes/inner-classes.md){download} · [返回本章目录](/inner-classes/)
