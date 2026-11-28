---
title: 同包与跨包导入
description: 包名、import 与访问修饰符
prev:
  text: 本章导读
  link: /imports/
next:
  text: 跨模块与访问权限
  link: /imports/topic-02
---
<ReadingTools chapter="类、包与模块导入" chapterLink="/imports/" />

# 同包与跨包导入

## 1.同一个包：

同一个包中的类可以直接使用类名，不需要 `import`。

```java
package com.ranan.student;

public class Student {}
```

```java
package com.ranan.student;

public class Test {
    Student student = new Student();
}
```

## 2.同一个模块、不同包：

同一模块中的包已经能够互相看见，不需要添加模块依赖，通常只需要导入目标类。

```java
package com.ranan.app;

import com.ranan.student.Student;

public class Test {
    public static void main(String[] args) {
        Student student = new Student();
    }
}
```

`import` 的格式：

```text
import 包名.类名;
```

也可以不写 `import`，直接使用完整类名：

```java
com.ranan.student.Student student =
        new com.ranan.student.Student();
```

---
依据：`notes/导入.md` 与对应练习源码。[下载原笔记](/notes/imports.md){download} · [返回本章目录](/imports/)
