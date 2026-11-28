---
title: JDK 动态代理
description: 代理接口方法并统一记录耗时
prev:
  text: 模拟 JUnit
  link: /reflection/topic-05
next:
  text: 反射与代理总结
  link: /reflection/topic-07
---
<ReadingTools chapter="单元测试、反射与注解" chapterLink="/reflection/" />

# JDK 动态代理

## 16.JDK 动态代理：在方法调用前后加入处理

`demo4proxy` 中，`StarService` 是服务接口，`Star` 是真正唱歌、跳舞的实现类。`ProxyUtil` 为 Star 创建一个也实现 `StarService` 的代理对象；`Test` 通过这个代理调用方法。

```text
调用者 → StarService 代理 → 准备话筒或场地 → Star 真正表演 → 返回结果
```

```java
Star star = new Star("Anran");
StarService proxy = ProxyUtil.createProxy(star);
proxy.sing("Happy Birthday to You");
System.out.println(proxy.dance()); // 输出真实方法返回的“谢谢！谢谢！”
```

这里“准备话筒，20万元”“准备场地，30万元”只是打印提示，并没有实现真正的收费。

### 代理对象是怎么创建的？

```java
StarService proxy = (StarService) Proxy.newProxyInstance(
        ProxyUtil.class.getClassLoader(),
        star.getClass().getInterfaces(),
        (proxyObject, method, args) -> {
            // 在真实方法前增加处理
            return method.invoke(star, args);
        }
);
```

上面是便于理解的简化写法；当前源码使用匿名 `InvocationHandler`，并按方法名分别打印准备话筒或场地的信息。

| 参数 | 作用 |
| --- | --- |
| 类加载器 | 加载运行时生成的代理类 |
| 接口数组 | 指定代理要实现哪些接口；本例包括 `StarService` |
| `InvocationHandler` | 规定每次通过代理调用接口方法时执行什么 |

这个 JDK 代理依赖接口。生成的对象可以作为 `StarService` 使用，但它不是 `Star` 对象，不能强转成 `Star`。`s.getClass().getInterfaces()` 取得 Star 直接实现的接口。

### 一次调用经过哪里？

执行 `proxy.sing("Happy Birthday to You")` 时，Java 把这次调用交给 `InvocationHandler.invoke(proxyObject, method, args)`：

1. `proxyObject` 是代理对象本身；`method` 表示这次调用的 `sing`；`args` 包含歌曲名。
2. 代理根据 `method.getName()` 判断要准备话筒，打印提示。
3. `method.invoke(star, args)` 用反射调用真实 Star 的 `sing()`。
4. 代理把真实调用的结果交还给调用者。`sing()` 是 void，结果为 null；`dance()` 返回字符串。

委托调用时要传真实对象 `star`，不要把代理对象再传进去，否则可能反复进入同一个 `invoke()`。当前源码已经使用 `return method.invoke(s, args)`，所以 `dance()` 的返回值可以正确传回 `Test`；若写成调用后固定 `return null`，返回值就会丢失。

### 我们讨论的理解：代理究竟改了什么？

已经有接口实现类，但希望在它的方法调用前后添加日志、权限检查或耗时统计等操作时，可以让调用者通过代理使用它。**效果像是给方法加了处理步骤，实际没有修改原实现类的方法。**

```java
StarService direct = star;  // 直接调用真实方法
StarService wrapped = proxy; // 先经过代理，再调用真实方法
```

两者都符合 `StarService` 接口，这是接口多态的体现。只有经由 `wrapped` 的调用才经过附加处理；直接调用 `star.sing()` 仍执行 Star 原来的方法。因此“就地修改”可以作为直觉类比，但不能理解为原对象的方法体被改写了。

这种做法适合多个方法需要统一处理的场景，例如记录日志、检查权限、统计耗时。代理提供统一的介入位置，具体的日志或权限规则仍需自己编写。若只是一个简单方法加一行代码，直接修改实现类也可能更直观。

### 多接口实现与动态代理有什么区别？

| 做法 | 解决的问题 | 谁编写方法实现？ |
| --- | --- | --- |
| 类实现多个接口 | 让一个类具备多套接口规定的能力 | 开发者在类中实现各接口方法 |
| JDK 动态代理 | 在调用已有接口方法时，统一加入额外处理并委托真实对象 | Java 在运行时生成代理类；开发者编写 `InvocationHandler.invoke()` |

两者可以一起使用：`Star` 可以实现多个接口，代理也可以实现传给 `newProxyInstance()` 的多个接口。多接口实现回答“对象能提供哪些方法”，代理回答“通过代理调用这些方法时怎样处理”。

**代理对象确实实现了接口，但你不用手写一个代理类并逐个实现 `sing()`、`dance()`。** Java 生成这些方法，并把调用转给同一个 `invoke()`；真正的业务仍由 `method.invoke(star, args)` 交给原对象。

### Star 独有的方法能被当前代理调用吗？

假设 `Star` 另有一个没有声明在 `StarService` 中的方法：

```java
public void rehearse() {
    System.out.println("排练");
}
```

当前代理按 `StarService` 接口生成，不能通过 `proxy.rehearse()` 调用这个独有方法，也不能把代理强转为 `Star`。若要让 `rehearse()` 经过当前 JDK 代理，应将它声明到所代理的某个接口中，并由 `Star` 实现；也可以另学基于子类的代理，但那是另一种方式。

因此，本例讨论的 JDK 动态代理范围是**通过代理调用的接口方法**。Java 对代理的 `toString()`、`equals()`、`hashCode()` 也有特殊转发规则，不影响这里对业务方法的理解。

## 17.代理优化练习：统一统计用户业务方法耗时

对应 `demo5proxy2`。最初 `UserServiceImp` 的 `login()`、`deleteUsers()`、`selectUsers()` 各自记录开始和结束时间并打印耗时；现在这些重复代码已注释，三个方法只负责业务模拟。`Test` 改为通过代理调用：

```java
UserService userService = ProxyUtil.createProxy(new UserServiceImp());
userService.login("admin", "123456");
userService.deleteUsers();
String[] names = userService.selectUsers();
System.out.println(Arrays.toString(names));
```

这里左边仍是 `UserService`：JDK 生成的代理实现这个接口，**不是** `UserServiceImp` 的实例。直接调用 `new UserServiceImp().login(...)` 不会经过代理，也就没有代理打印的耗时。

### 一处代理逻辑覆盖三个方法

当前 `ProxyUtil.createProxy(T obj)` 是泛型方法，取得真实对象直接实现的接口，创建代理；无论调用三个接口方法中的哪一个，都会进入同一个处理器：

```java
long start = System.currentTimeMillis();
Object answer = method.invoke(obj, args);
long end = System.currentTimeMillis();
System.out.println(method.getName() + "方法耗时："
        + (end - start) / 1000.0 + "秒");
return answer;
```

`method` 表示本次调用的方法，`obj` 是原来的 `UserServiceImp`，`args` 是本次传入的参数。`method.invoke(obj, args)` 真正执行原方法，返回值保存在 `answer` 中，再交回调用者。所以 `selectUsers()` 的 `String[]` 仍能正常返回；`void` 方法得到的反射结果为 null。

```text
Test 调用接口方法
    → 生成的代理进入 invoke
    → 记录开始时间
    → 反射调用 UserServiceImp 的对应方法
    → 记录结束时间、打印耗时
    → 返回原方法的结果
```

把耗时统计从各业务方法集中到代理里，新增接口方法时也可以复用这套处理。这是“统一给多个调用加处理”的实际用途；**原业务方法没有被动态改写**。

### 泛型方法与使用边界

`<T> T createProxy(T obj)` 让工具在调用处看起来能返回相同类型，但当前写法内部有强制转换 `(T)`，编译器不能保证一定安全。它只适用于有接口的对象，并且调用方应使用代理实现的**接口类型**接收：

```java
UserService service = ProxyUtil.createProxy(new UserServiceImp()); // 本例可用
// UserServiceImp impl = ProxyUtil.createProxy(new UserServiceImp());
// 代理不是 UserServiceImp，不能这样接收
```

`obj.getClass().getInterfaces()` 只取得该类直接声明实现的接口。若对象没有接口，当前 JDK 代理方式无法按预期创建代理。

当前统计也有一个边界：如果真实方法抛异常，`method.invoke(...)` 之后的结束时间和输出不会执行；要连失败调用也计时，可把结束记录放在 `finally` 中。`System.currentTimeMillis()` 适合这个入门演示，做精细耗时测量时可使用 `System.nanoTime()`。

### 对照自己的源码

<SourceCode id="reflection-06" />

---
依据：`notes/18反射与注解.md` 与对应练习源码。[下载原笔记](/notes/reflection.md){download} · [返回本章目录](/reflection/)
