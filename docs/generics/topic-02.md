---
title: 泛型接口与泛型方法
description: 类型参数放在接口、类或方法的不同位置
prev:
  text: 泛型的目的与泛型类
  link: /generics/topic-01
next:
  text: 通配符及上下限
  link: /generics/topic-03
---
<ReadingTools chapter="泛型" chapterLink="/generics/" />

# 泛型接口与泛型方法

## 3.泛型接口：

你的 `Data<E>` 把增删改查操作定义成一套可复用的规范：

```java
public interface Data<E> {
    void add(E e);
    void delete(E e);
    void update(E e);
    E query(int id);
}

public class StudentData implements Data<Student> {
    // 实现方法时，E 已经确定为 Student
}
```

`TeacherData implements Data<Teacher>` 同理。这样一套接口可以服务于不同数据类型，同时让每个实现类只接收自己的类型。你现在的 `StudentData`、`TeacherData` 方法体仍为空，`query()` 返回 `null`，它们用于演示**泛型接口的声明和实现**，尚未完成真实的增删改查功能。

## 4.泛型方法：

泛型方法在**返回类型前**声明自己的类型参数：

```java
public static <T> void printArray(T[] values) {
    for (T value : values) {
        System.out.println(value);
    }
}

String[] names = {"Anran", "Bobo"};
printArray(names); // 本次调用中，T 推断为 String
```

`<T>` 表示“这个方法要使用类型参数 T”，后面的 `void` 才是返回类型。泛型方法可以写在普通类中，不要求整个类也是泛型类。

你的 `GenericDemo4` 中 `printArray()` 方法体为空、`getMax()` 直接返回 `null`；目前只演示了声明和调用语法，**还没有真正打印数组或找最大值**。若以后实现 `getMax()`，还要明确元素之间如何比较。

### 对照自己的源码

<SourceCode id="generics-02" />

---
依据：`notes/12泛型.md` 与对应练习源码。[下载原笔记](/notes/generics.md){download} · [返回本章目录](/generics/)
