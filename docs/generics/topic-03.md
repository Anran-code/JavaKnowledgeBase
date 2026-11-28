---
title: 通配符及上下限
description: 不变性、extends 和 super
prev:
  text: 泛型接口与泛型方法
  link: /generics/topic-02
next:
  text: 包装类与类型转换
  link: /generics/topic-04
---
<ReadingTools chapter="泛型" chapterLink="/generics/" />

# 通配符及上下限

## 5.通配符 `?` 与泛型的不变性：

虽然 `Xiaomi extends Car`，但 `ArrayList<Xiaomi>` **不是** `ArrayList<Car>` 的子类型。所以接收 `ArrayList<Car>` 的方法不能直接接收 `ArrayList<Xiaomi>`。

```java
ArrayList<Xiaomi> cars = new ArrayList<>();
// go(cars); // go(ArrayList<Car>)：编译错误
```

如果方法只关心“这是某种类型的列表”，可以使用通配符 `?`。例如 `ArrayList<?>` 可接收多种元素类型的列表；但由于具体类型未知，不能随意往里加入非 `null` 元素，读出时只能当作 `Object`。

`?` 表示**未知的某个类型**；`T` 则是自己声明的**有名字的类型参数**，可以在参数和返回值之间重复使用，表示它们是同一种类型。

## 6.通配符上限与下限：

你的 `GenericDemo5` 使用上限，让赛车方法只接收 `Car` 及其子类的列表：

```java
public static void go1(ArrayList<? extends Car> cars) {
    Car car = cars.get(0); // 可以按 Car 读取
    // cars.add(new Xiaomi()); // 编译错误：实际列表也可能是 ArrayList<LX>
}
```

| 写法 | 可传入的列表示例 | 主要用途 |
| --- | --- | --- |
| `? extends Car` | `ArrayList<Car>`、`ArrayList<Xiaomi>`、`ArrayList<LX>` | 从列表中**读取**，至少能当作 `Car` |
| `? super Car` | `ArrayList<Car>`、`ArrayList<Object>` | 向列表中**写入** `Car` 或其子类 |

`? extends Car` 不能接收 `ArrayList<Dog>`。它虽然允许不同的汽车子类列表传进来，但方法内不知道具体是哪种子类，因此不能安全地加入一辆新车（`null` 除外）。

`? super Car` 表示未知类型是 `Car` 或 `Car` 的父类型，所以可以加入 `Car`、`Xiaomi` 等对象；读出时不能保证比 `Object` 更具体：

```java
public static void addCar(ArrayList<? super Car> cars) {
    cars.add(new Car());
    cars.add(new Xiaomi());
    Object value = cars.get(0);
}
```

可以先用一句话记：**主要读取用 `extends`，主要写入用 `super`。** 实际方法参数也常写成 `List<? extends Car>` 或 `List<? super Car>`，这样不仅能接收 `ArrayList`，还可接收其他 `List` 实现。

### 对照自己的源码

<SourceCode id="generics-03" />

---
依据：`notes/12泛型.md` 与对应练习源码。[下载原笔记](/notes/generics.md){download} · [返回本章目录](/generics/)
