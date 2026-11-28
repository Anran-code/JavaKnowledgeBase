---
title: 构造器、字段和方法
description: 访问限制、泛型擦除与通用保存练习
prev:
  text: 反射获取类与成员
  link: /reflection/topic-02
next:
  text: 定义并解析注解
  link: /reflection/topic-04
---
<ReadingTools chapter="单元测试、反射与注解" chapterLink="/reflection/" />

# 构造器、字段和方法

## 5.Constructor：创建对象

```java
Class<Dog> c = Dog.class;
Constructor<Dog> con = c.getDeclaredConstructor(String.class, int.class);
Dog dog = con.newInstance("小狗", 2);

Constructor<Dog> empty = c.getDeclaredConstructor();
empty.setAccessible(true);
Dog another = empty.newInstance();
```

`Dog` 的无参构造方法是 private，因此调用前需放开访问检查。查找构造方法时传入的是**参数类型**，创建对象时传入的是**参数值**；`int.class` 与 `Integer.class` 不一样，查找时要匹配实际声明。

`getParameterCount()` 可以取得参数数量。

## 6.Field：读取与修改字段

```java
Dog dog = new Dog("小狗", 2);
Field field = Dog.class.getDeclaredField("hobby");
field.setAccessible(true);
field.set(dog, "play");
String hobby = (String) field.get(dog);
```

| API | 含义 |
| --- | --- |
| `getName()` | 字段名 |
| `getType()` | 字段声明的类型，返回 Class 对象 |
| `get(对象)` | 读取这个对象的字段值，返回 Object |
| `set(对象, 值)` | 修改这个对象的字段值 |

这里 `field` 描述“hobby 这个字段”，而 `dog` 指定“读取哪一只狗的数据”。静态字段属于类，反射访问时对象参数可以传 `null`。

反射写字段不会自动调用 setter，所以也不会自动执行 setter 中的校验。

## 7.Method：调用方法

```java
Dog dog = new Dog("小狗", 2);
Method eat = Dog.class.getDeclaredMethod("eat", String.class);
String answer = (String) eat.invoke(dog, "bone");

Method privateEat = Dog.class.getDeclaredMethod("eat");
privateEat.setAccessible(true);
privateEat.invoke(dog);
```

`invoke(调用对象, 实际参数...)` 执行方法并返回结果；无返回值方法返回 `null`，静态方法的调用对象可传 `null`。方法名相同但参数不同，需要分别查找对应重载。

若被调用的方法内部抛出异常，反射调用通常以 `InvocationTargetException` 包装它，可通过 `getCause()` 查看原始异常。

## 8.之前遇到的 IllegalAccessException：

`SaveObjectFrame` 已通过 `getDeclaredFields()` 找到 `Dog` 的私有字段，但直接执行 `field.get(obj)` 时仍会检查访问权限，所以此前出现了：

```text
IllegalAccessException: cannot access ... with modifiers "private"
```

当前代码已在读取前添加：

```java
field.setAccessible(true);
Object value = field.get(obj);
```

`setAccessible(true)` 表示请求关闭该反射对象的 Java 语言访问检查，并不是把字段本身改成 public。它也不是对所有类都有效：受到模块封装等限制时仍可能失败。日常业务优先使用公开方法，反射用于确有需要的通用处理。

## 9.反射与泛型擦除：

`ReflectDemo3` 对 `ArrayList<String>` 反射调用 `add(Object)`，加入了 `9.1` 和 `true`。

```java
List<String> list = new ArrayList<>();
Method add = list.getClass().getDeclaredMethod("add", Object.class);
add.invoke(list, 9.1);
```

泛型主要在编译阶段检查，擦除后 `ArrayList.add()` 接收 Object。反射绕过了这次编译期类型检查，但并没有让混入的对象变成 String；后续按 String 读取时可能出现 `ClassCastException`。

## 10.SaveObjectFrame：反射的通用处理练习

处理过程：接收 Object → `getClass()` 获取实际类 → 遍历字段 → 读取字段名、类型和值 → 追加写入文本文件。

因此同一个 `saveObject(Object obj)` 可以处理 Dog、Student、Teacher，而不用为每种类单独写一套输出代码。

当前实现的几个边界：

- 使用 `getDeclaredFields()`，只处理当前类声明的字段，没有向父类逐层查找。
- 文件路径是相对工作目录的 `18-junit-reflect-annotation-proxy/src/obj.txt`，不是固定相对 Java 文件所在位置。
- 当前 `PrintStream` 未关闭，宜使用 try-with-resources；`obj == null` 也尚未处理。
- 这是把字段转成文本的练习，不是完整的对象序列化框架，也没有实现从文件恢复对象。

### 对照自己的源码

<SourceCode id="reflection-03" />

---
依据：`notes/18反射与注解.md` 与对应练习源码。[下载原笔记](/notes/reflection.md){download} · [返回本章目录](/reflection/)
