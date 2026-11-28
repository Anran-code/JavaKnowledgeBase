---
title: 泛型的目的与泛型类
description: 让容器保存的类型在编译期确定
prev:
  text: 本章导读
  link: /generics/
next:
  text: 泛型接口与泛型方法
  link: /generics/topic-02
---
<ReadingTools chapter="泛型" chapterLink="/generics/" />

# 泛型的目的与泛型类

## 1.为什么使用泛型：

泛型把“要存放或处理的数据类型”作为参数交给类、接口或方法。你的 `GenericDemo1` 对比了不写泛型和写泛型的集合：

```java
ArrayList list = new ArrayList(); // 原始类型：不同类型都能放进去
list.add(123);
list.add("Java");

ArrayList<Integer> numbers = new ArrayList<>();
numbers.add(123);
// numbers.add("Java"); // 编译错误
Integer number = numbers.get(0); // 不需要强制转换
```

不写泛型时，取出的元素按 `Object` 看待，强制转换可能在运行时失败。写成 `ArrayList<Integer>` 后，编译器能提前限制放入的类型，取出时也更方便。`ArrayList` 单独使用叫**原始类型**，新代码中通常不建议这样写。

## 2.泛型类：

在类名后声明类型参数，例如你的 `MyArrayList<E>`：

```java
public class MyArrayList<E> {
    private ArrayList<E> list = new ArrayList<>();

    public boolean add(E value) {
        list.add(value);
        return true;
    }

    public boolean remove(E value) {
        return list.remove(value);
    }
}

MyArrayList<String> names = new MyArrayList<>();
names.add("Anran");
```

`E` 是类型参数的名字，不是某个固定类型。创建 `MyArrayList<String>` 时，该对象的 `add(E)`、`remove(E)` 都按 `String` 使用。常见命名有 `E`（元素）、`T`（一般类型）、`K`（键）、`V`（值）。

### 对照自己的源码

<SourceCode id="generics-01" />

---
依据：`notes/12泛型.md` 与对应练习源码。[下载原笔记](/notes/generics.md){download} · [返回本章目录](/generics/)
