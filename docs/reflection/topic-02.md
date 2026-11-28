---
title: 反射获取类与成员
description: Class 和 Declared 系列 API
prev:
  text: JUnit 单元测试
  link: /reflection/topic-01
next:
  text: 构造器、字段和方法
  link: /reflection/topic-03
---
<ReadingTools chapter="单元测试、反射与注解" chapterLink="/reflection/" />

# 反射获取类与成员

## 2.什么是反射？

反射是在程序运行时，获取类的信息，并动态创建对象、访问字段和调用方法的机制。

```text
Class 对象
├── Constructor：构造方法 → 创建对象
├── Field：字段 → 读取、修改数据
└── Method：方法 → 调用行为
```

普通写法是事先知道类，再直接 `new Dog(...)`、调用方法；反射把“类有哪些成员、要操作哪个成员”也变成运行时可以处理的数据，适合通用工具和框架。

## 3.获取 Class 对象：

`ReflectDemo1` 演示了三种写法：

```java
Class<Student> c1 = Student.class;
Class<?> c2 = Class.forName("com.ranan.demo2reflect.Student");
Student student = new Student();
Class<?> c3 = student.getClass();
```

| 写法 | 使用场景 |
| --- | --- |
| `类名.class` | 编译时已经知道类型 |
| `Class.forName("全限定类名")` | 类名来自字符串，例如配置 |
| `对象.getClass()` | 已有对象，获取其实际运行类型 |
| `getName()` | 获取包名和类名，例如 `com.ranan.demo2reflect.Student` |
| `getSimpleName()` | 获取简单类名，例如 `Student` |

在本例相同类加载器下，三种方式取得同一个类的 `Class` 对象。它描述类本身，不是某一个学生实例。笔记使用 `Class<?>` 等泛型写法，减少源码中原始类型 `Class` 带来的不明确转换。

## 4.获取成员：普通获取与 Declared 获取

| API | 获取范围 |
| --- | --- |
| `getConstructors()` | 当前类的 public 构造方法 |
| `getDeclaredConstructors()` | 当前类声明的所有构造方法，包括 private |
| `getFields()` | public 字段，包括继承而来的 public 字段 |
| `getDeclaredFields()` | 当前类声明的字段，包括 private，不包含父类声明的字段 |
| `getMethods()` | public 方法，包括继承的方法 |
| `getDeclaredMethods()` | 当前类声明的方法，包括 private，不包含父类声明的方法 |

单数形式用于精确查找，例如 `getDeclaredField("hobby")`、`getDeclaredMethod("eat", String.class)`。**获取到 private 成员，不等于已经有权限使用它。**

构造方法不继承；反射返回的成员数组也不要依赖其排列顺序与源码一致。

### 对照自己的源码

<SourceCode id="reflection-02" />

---
依据：`notes/18反射与注解.md` 与对应练习源码。[下载原笔记](/notes/reflection.md){download} · [返回本章目录](/reflection/)
