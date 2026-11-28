---
title: 电影管理练习
description: 从业务操作回看 ArrayList
prev:
  text: LinkedList 作为队列和栈
  link: /collections/topic-03
next:
  text: Set 与去重顺序
  link: /collections/topic-05
---
<ReadingTools chapter="集合" chapterLink="/collections/" />

# 电影管理练习

## 7.综合练习：电影信息操作系统

`practice1` 把前面学过的集合、对象、方法拆分、循环和异常处理组合到一个控制台小项目中：

```text
Test.main() → 创建 MovieService 并启动菜单
MovieService → 保存电影列表，负责上架、下架、查询、按演员批量删除
Movie → 保存电影名、评分、主演、票价
```

`Movie` 使用 Lombok 的 `@Data`、`@AllArgsConstructor`、`@NoArgsConstructor` 自动生成常用方法和构造方法。Lombok 是额外的工具库，不是 Java 语言自带的关键字；项目要正确配置 Lombok 才能使用这些自动生成的方法。

### 集合保存与查询

`MovieService` 用 `ArrayList<Movie>` 保存多部电影。上架时创建 `Movie` 对象并加入列表；`queryMovieByName(name)` 用增强 `for` 逐个查找，找到就返回对象，找不到返回 `null`：

```java
for (Movie movie : movies) {
    if (movie.getName().equals(name)) {
        return movie;
    }
}
return null;
```

调用处要判断是否为 `null`，再读取电影信息。下架时先找到目标对象，再用 `movies.remove(movie)` 删除；电影重名时，当前方法只会找到并删除**第一部**匹配的电影。

### 按演员批量删除

“封杀某个明星”需要删除该演员的**所有电影**，你的代码使用迭代器遍历，并通过 `it.remove()` 安全删除当前元素：

```java
Iterator<Movie> it = movies.iterator();
while (it.hasNext()) {
    Movie movie = it.next();
    if (movie.getActor().equals(actor)) {
        it.remove();
    }
}
```

`hasActor` 用于记录是否真的删到了电影；若一部都没有，就提示用户重新输入。这里很好地应用了前一节“遍历时不能随意用 `movies.remove(...)`”的知识。

### 输入与异常处理

菜单使用 `while (true)` 持续运行，输入 `5` 时 `return` 结束 `start()`。评分和票价读取使用 `try-catch`：输入不是数字时，`Scanner.nextDouble()` 抛出 `InputMismatchException`；捕获后用 `sc.next()` 消费错误输入，再让用户重试。负数则通过条件判断提示不合法，也可以不专门抛一个异常。这里捕获具体的异常类型通常比一律 `catch (Exception e)` 更清楚。

### 练习中修正的地方

`addMovie()` 原先在“请输入票价”时再次给 `score` 赋值，并把 `score` 同时传给评分和票价字段，导致原评分被覆盖。现已改为让票价输入、校验、创建对象和成功提示都使用 `price`：

```java
price = sc.nextDouble();
// 验证 price 后：
movies.add(new Movie(name, score, actor, price));
```

另外，`Scanner.next()` 通常会跳过空白并等待下一个词，因此 `name.equals("")`、`actor != null` 这类检查不能有效验证“用户只按了回车”；若以后需要允许带空格的电影名或演员名，再考虑按整行读取。

### 对照自己的源码

<SourceCode id="collections-04" />

---
依据：`notes/13集合.md` 与对应练习源码。[下载原笔记](/notes/collections.md){download} · [返回本章目录](/collections/)
