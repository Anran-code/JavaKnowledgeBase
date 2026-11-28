---
title: JUnit 单元测试
description: 测试方法与断言的入口
prev:
  text: 本章导读
  link: /reflection/
next:
  text: 反射获取类与成员
  link: /reflection/topic-02
---
<ReadingTools chapter="单元测试、反射与注解" chapterLink="/reflection/" />

# JUnit 单元测试

## 1.JUnit 单元测试：

单元测试用于单独检查一个方法的行为，不必每次都从整个项目的 `main()` 开始运行。本模块使用 **JUnit 4**，导入的是 `org.junit.Test`。

```java
@Test
public void testGetMaxIndex() {
    Assert.assertEquals(-1, StringUtil.getMaxIndex(""));
}
```

- 本例测试方法写成 `public void`，无参数，并标记 `@Test`。
- `Assert.assertEquals(期望值, 实际值)` 自动比较结果，不相等时测试失败；也可以在最前面添加失败提示。
- 仅打印结果不等于验证正确性；断言才能明确表达预期。
- 测试要考虑正常值、空字符串、`null` 等边界。

当前 `getMaxIndex("abcdefg")` 返回的是长度 7，测试也断言为 7。若按方法名理解为“最大有效下标”，应该是 6。**测试通过说明代码符合断言，不代表断言一定符合需求。**

### 对照自己的源码

<SourceCode id="reflection-01" />

---
依据：`notes/18反射与注解.md` 与对应练习源码。[下载原笔记](/notes/reflection.md){download} · [返回本章目录](/reflection/)
