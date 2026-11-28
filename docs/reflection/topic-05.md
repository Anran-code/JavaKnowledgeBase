---
title: 模拟 JUnit
description: 用注解标记、反射发现并调用方法
prev:
  text: 定义并解析注解
  link: /reflection/topic-04
next:
  text: JDK 动态代理
  link: /reflection/topic-06
---
<ReadingTools chapter="单元测试、反射与注解" chapterLink="/reflection/" />

# 模拟 JUnit

## 15.模拟 JUnit：注解和反射结合

`AnnotationDemo4` 使用自定义 `@MyTest(count = 3)`，表示标记的方法需要执行三次：

```java
for (Method method : AnnotationDemo4.class.getDeclaredMethods()) {
    if (method.isAnnotationPresent(MyTest.class)) {
        int count = method.getDeclaredAnnotation(MyTest.class).count();
        for (int i = 0; i < count; i++) {
            method.invoke(annotationDemo4);
        }
    }
}
```

最终 Test1 执行 1 次，Test3 执行 3 次；Test2、Test4 没有标记，不执行。反射枚举方法的顺序不保证固定，因此不要求 Test1 一定先执行。

当前简化版假设被标记的方法无参数且可访问，也没有为每个测试单独捕获异常；某个方法抛异常会中断后续执行。完整测试框架还需要处理方法合法性、断言、异常收集和测试报告。

### 对照自己的源码

<SourceCode id="reflection-05" />

---
依据：`notes/18反射与注解.md` 与对应练习源码。[下载原笔记](/notes/reflection.md){download} · [返回本章目录](/reflection/)
