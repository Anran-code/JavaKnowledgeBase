---
title: 定义并解析注解
description: 注解属性、元注解与反射读取
prev:
  text: 构造器、字段和方法
  link: /reflection/topic-03
next:
  text: 模拟 JUnit
  link: /reflection/topic-05
---
<ReadingTools chapter="单元测试、反射与注解" chapterLink="/reflection/" />

# 定义并解析注解

## 11.什么是注解？

注解（Annotation）是附加在类、方法、字段等位置的**元数据标记**，与 `//`、`/* */` 这样的注释不同。注解本身不会自动执行业务，编译器、注解处理器或运行时程序读取它后，才会做对应处理。

例如 `@Override` 供编译器检查重写关系，JUnit 读取 `@Test` 来识别测试方法，Lombok 的 `@Data` 等由编译期处理器生成代码。不能把所有注解都理解成“运行时通过反射执行”。

## 12.自定义注解与属性：

```java
public @interface MyBook {
    String name();
    int age() default 18;
    String[] address();
}

@MyBook(name = "Anran", address = {"Beijing", "Shanghai"})
class BookDemo { }
```

声明注解使用 `@interface`。属性写成无参方法的形式；有 `default` 的属性可以省略，没有默认值的必须填写。常见属性类型包括基本类型、String、Class、枚举、注解，以及这些类型的一维数组。

当本次只需要填写名为 `value` 的属性时，可以省略 `value =`：

```java
@A("ANRAN") // 等价于 @A(value = "ANRAN")
```

其他属性只要有默认值，也不影响这个简写规则。注解类型隐式继承 `java.lang.annotation.Annotation`；反射取得注解对象后，通过 `注解对象.属性名()` 读取值，不要把源码中的标记理解为普通的手写 `new` 表达式。

## 13.元注解：规定注解怎么使用

```java
@Target({ElementType.METHOD, ElementType.TYPE})
@Retention(RetentionPolicy.RUNTIME)
public @interface MyTest2 {
    String value();
    double price() default 100;
    String[] adddress();
}
```

这里保留源码中的属性名 `adddress`，使用和解析时必须与声明一致。

| 元注解 | 作用 |
| --- | --- |
| `@Target` | 限制注解可标记的位置 |
| `@Retention` | 指定注解保留到哪个阶段 |

常用位置：`TYPE` 类/接口等类型声明、`FIELD` 字段、`METHOD` 方法、`PARAMETER` 参数、`CONSTRUCTOR` 构造方法、`LOCAL_VARIABLE` 局部变量。

| 保留策略 | 含义 |
| --- | --- |
| `SOURCE` | 只保留在源代码中 |
| `CLASS` | 保留到 class 文件，默认策略；通常不能通过运行时反射获取 |
| `RUNTIME` | 保留到运行时，可以通过反射读取 |

**运行时要解析自定义注解，就要使用 RUNTIME。** 当前 `A`、`MyBook` 没有声明 Retention，因此默认是 CLASS；`MyTest`、`MyTest1`、`MyTest2` 则设置了 RUNTIME。

## 14.解析类和方法上的注解：

`AnnotationDemo3` 分别解析 Demo 类和它的 `go()` 方法：

```java
Class<Demo> c = Demo.class;
if (c.isAnnotationPresent(MyTest2.class)) {
    MyTest2 annotation = c.getAnnotation(MyTest2.class);
    System.out.println(annotation.value());
    System.out.println(annotation.price());
    System.out.println(Arrays.toString(annotation.adddress()));
}

Method method = c.getDeclaredMethod("go");
MyTest2 annotation = method.getAnnotation(MyTest2.class);
```

| API | 作用 |
| --- | --- |
| `isAnnotationPresent(注解类型.class)` | 判断是否存在该注解 |
| `getAnnotation(注解类型.class)` | 获取指定注解，不存在时返回 null |
| `getDeclaredAnnotation(...)` | 获取直接声明在当前元素上的指定注解 |
| `注解对象.value()` 等 | 读取属性值 |

类上的注解和方法上的注解是两个独立位置，要获取对应的 Class 或 Method 再解析，不会因为类有注解就自动让每个方法都有同样的注解。

### 对照自己的源码

<SourceCode id="reflection-04" />

---
依据：`notes/18反射与注解.md` 与对应练习源码。[下载原笔记](/notes/reflection.md){download} · [返回本章目录](/reflection/)
