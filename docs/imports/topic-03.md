---
title: 导入规则速查
description: 三种情况与 module-info.java
prev:
  text: 跨模块与访问权限
  link: /imports/topic-02
next:
  text: 返回全书总目录
  link: /
---
<ReadingTools chapter="类、包与模块导入" chapterLink="/imports/" />

# 导入规则速查

## 5.三种情况总结：

| 类的位置 | 是否需要模块依赖 | 是否需要 `import` |
| --- | --- | --- |
| 同一模块、同一个包 | 不需要 | 不需要 |
| 同一模块、不同包 | 不需要 | 通常需要 |
| 不同模块 | 需要 | 通常需要 |

简单记忆：

```text
同包直接用
同模块跨包要 import
跨模块先加依赖，再 import
最后还要检查访问权限
```

## 6.`module-info.java`：

如果以后使用 Java 模块系统，提供类的模块还需要导出包：

```java
module student.module {
    exports com.ranan.student;
}
```

调用方模块需要声明依赖：

```java
module app.module {
    requires student.module;
}
```

当前 IDEA 基础练习没有使用 `module-info.java` 时，只需配置 IDEA 模块依赖和普通 `import`。

---
依据：`notes/导入.md` 与对应练习源码。[下载原笔记](/notes/imports.md){download} · [返回本章目录](/imports/)
