---
title: 跨模块与访问权限
description: 项目依赖和可见性是两件事
prev:
  text: 同包与跨包导入
  link: /imports/topic-01
next:
  text: 导入规则速查
  link: /imports/topic-03
---
<ReadingTools chapter="类、包与模块导入" chapterLink="/imports/" />

# 跨模块与访问权限

## 3.不同模块：

跨模块使用类时，需要先让调用方模块依赖提供类的模块，再使用 `import`。

在 IDEA 中添加依赖：

```text
File
→ Project Structure
→ Modules
→ 选择调用方模块
→ Dependencies
→ +
→ Module Dependency
→ 选择提供类的模块
→ Apply
```

例如 `08-interface` 要使用 `09-more-advanced-oop2` 中的类，依赖方向为：

```text
08-interface
      ↓ 依赖
09-more-advanced-oop2
```

添加依赖后再导入：

```java
import com.ranan.innerclass3.Stu;
```

`import` 不会自动建立模块依赖。二者的作用不同：

```text
模块依赖：让当前模块能够看见目标模块
import：让代码可以省略类的完整包名
```

## 4.访问权限：

能够找到类，不代表一定能够使用它。跨包使用的类通常要声明为 `public`：

```java
public class Student {
    public Student() {}

    public void show() {}
}
```

如果类没有写 `public`：

```java
class Student {}
```

它只有包访问权限，只能在同一个包中使用。构造方法、成员变量和方法也需要具有合适的访问权限。

`import` 和模块依赖都不能绕过 `private`、默认、`protected`、`public` 等访问限制。

---
依据：`notes/导入.md` 与对应练习源码。[下载原笔记](/notes/imports.md){download} · [返回本章目录](/imports/)
