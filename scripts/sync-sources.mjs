import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { codeToHtml } from 'shiki'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const config = JSON.parse(await fs.readFile(path.join(root, 'knowledge.config.json'), 'utf8'))
const sourceRoot = path.resolve(root, config.sourceRoot)
const entries = [
  ['hello','01-HelloWorld/src/com/ranan/obj/helloworld/HelloWorld.java',1,7],
  ['basic','02-basic/src/com/ranan/obj/basic/Basic.java',12,18],
  ['types','02-basic/src/com/ranan/obj/type/Type.java',4,12],
  ['overload','02-basic/src/com/ranan/obj/basic/MethodOverload.java',4,15],
  ['scanner','02-basic/src/com/ranan/obj/scanner/MyScanner.java',15,29],
  ['random','02-basic/src/com/ranan/obj/basic/Basic.java',25,32],
  ['array','04-array/src/com/ranan/obj/array/Array.java',28,42],
  ['array2d','04-array/src/com/ranan/obj/array/Array2D.java',10,21],
  ['poker','04-array/src/com/ranan/obj/array/Poker.java',9,23],
  ['puzzle','04-array/src/com/ranan/obj/array/HuaRongRoadDemo.java',29,43],
  ['practice','02-basic/src/com/ranan/obj/practice/Practice.java',6,23],
  ["flow-if", "03-flow-control/src/com/ranan/obj/branch/IfBranch.java", 26, 36],
  ["flow-switch", "03-flow-control/src/com/ranan/obj/branch/SwitchBranch.java", 16, 27],
  ["flow-while", "03-flow-control/src/com/ranan/obj/loop/While.java", 10, 19],
  ["flow-nested", "03-flow-control/src/com/ranan/obj/loop/NestedLoop.java", 12, 18],
  ["flow-calculator", "03-flow-control/src/com/ranan/obj/practice/SimpleCalculator.java", 44, 63],
  ["flow-verification", "03-flow-control/src/com/ranan/obj/practice/VerificationCode.java", 31, 52],
  ["flow-guess", "03-flow-control/src/com/ranan/obj/practice/GuessNumber.java", 18, 42],
  ["flow-prime", "03-flow-control/src/com/ranan/obj/practice/PrimeNumberPrint.java", 11, 30],
  ["flow-do", "03-flow-control/src/com/ranan/obj/loop/DoWhile.java", 8, 14],
  ["flow-for", "03-flow-control/src/com/ranan/obj/loop/For.java", 8, 12],
  ["oop-star", "05-oop/src/com/ranan/obj/Star.java", 3, 8],
  ["oop-star-test", "05-oop/src/com/ranan/obj/Test.java", 4, 10],
  ["oop-student", "05-oop/src/com/ranan/obj/Student.java", 8, 18],
  ["oop-student-test", "05-oop/src/com/ranan/obj/Test2.java", 4, 11],
  ["oop-encapsulation", "05-oop/src/com/ranan/encapsulation/Student.java", 12, 28],
  ["oop-encapsulation-test", "05-oop/src/com/ranan/encapsulation/Test.java", 4, 11],
  ["oop-static-student", "05-oop/src/com/ranan/staticfield/Student.java", 3, 11],
  ["oop-static-test", "05-oop/src/com/ranan/staticfield/Test.java", 4, 15],
  ["oop-movie", "05-oop/src/com/ranan/practice/Movie.java", 3, 15],
  ["oop-movie-system", "05-oop/src/com/ranan/practice/MovieSystem.java", 4, 26],
  ["oop-movie-search", "05-oop/src/com/ranan/practice/MovieSystem.java", 50, 62],
  ["oop-practice", "05-oop/src/com/ranan/practice/Practice.java", 5, 29],
  ["adv-people", "06-advanced-oop/src/com/ranan/extends1/People.java", 3, 20],
  ["adv-teacher", "06-advanced-oop/src/com/ranan/extends1/Teacher.java", 3, 13],
  ["adv-constructor-people", "06-advanced-oop/src/com/ranan/constructor/People.java", 3, 15],
  ["adv-constructor-teacher", "06-advanced-oop/src/com/ranan/constructor/Teacher.java", 3, 15],
  ["adv-super", "06-advanced-oop/src/com/ranan/extends4/Test.java", 10, 32],
  ["adv-brother", "06-advanced-oop/src/com/ranan/brother_constructor/Student.java", 9, 21],
  ["adv-override", "06-advanced-oop/src/com/ranan/override/Test.java", 10, 21],
  ["adv-animal", "06-advanced-oop/src/com/ranan/polymorphsm1/Animal.java", 3, 9],
  ["adv-wolf", "06-advanced-oop/src/com/ranan/polymorphsm1/Wolf.java", 3, 14],
  ["adv-poly-test", "06-advanced-oop/src/com/ranan/polymorphsm1/Test.java", 4, 26],
  ["adv-card", "06-advanced-oop/src/com/ranan/practice/Card.java", 4, 14],
  ["adv-silver", "06-advanced-oop/src/com/ranan/practice/SilverCard.java", 4, 20],
  ["adv-gold", "06-advanced-oop/src/com/ranan/practice/GoldenCard.java", 4, 22],
  ["adv-final", "07-more-advanced-oop/src/com/ranan/myfinal/FinalDemo.java", 3, 21],
  ["adv-single-a", "07-more-advanced-oop/src/com/ranan/singleinstance/A.java", 3, 14],
  ["adv-single-b", "07-more-advanced-oop/src/com/ranan/singleinstance/B.java", 3, 15],
  ["adv-direction", "07-more-advanced-oop/src/com/ranan/enumdemo/Direction.java", 3, 8],
  ["adv-enum-test", "07-more-advanced-oop/src/com/ranan/enumdemo/Test2.java", 8, 46],
  ["adv-abstract-animal", "07-more-advanced-oop/src/com/ranan/abstractdemo2/Animal.java", 3, 5],
  ["adv-abstract-dog", "07-more-advanced-oop/src/com/ranan/abstractdemo2/Dog.java", 3, 8],
  ["iface-a", "08-interface/src/com/ranan/interface1/A.java", 4, 11],
  ["iface-b", "08-interface/src/com/ranan/interface1/B.java", 3, 5],
  ["iface-impl", "08-interface/src/com/ranan/interface1/Test.java", 12, 29],
  ["iface-types", "08-interface/src/com/ranan/interface2/Test.java", 4, 21],
  ["iface-contract", "08-interface/src/com/ranan/interface3/ClassDataInter.java", 4, 7],
  ["iface-plan1", "08-interface/src/com/ranan/interface3/ClassDataInterImplement1.java", 3, 29],
  ["iface-plan2", "08-interface/src/com/ranan/interface3/ClassDataInterImplement2.java", 3, 42],
  ["iface-data-test", "08-interface/src/com/ranan/interface3/Test.java", 7, 32],
  ["iface-methods", "08-interface/src/com/ranan/interface4/A.java", 3, 22],
  ["iface-method-test", "08-interface/src/com/ranan/interface4/Test.java", 3, 15],
  ["iface-multi", "08-interface/src/com/ranan/interface5/Test.java", 12, 43],
  ["iface-conflicts", "08-interface/src/com/ranan/interface5/Test.java", 45, 98],
  ["home-switch", "08-interface/src/com/ranan/practice/Switch.java", 3, 5],
  ["home-status", "08-interface/src/com/ranan/practice/Status.java", 3, 6],
  ["home-device", "08-interface/src/com/ranan/practice/Device.java", 3, 40],
  ["home-lamp", "08-interface/src/com/ranan/practice/Lamp.java", 3, 14],
  ["home-wash", "08-interface/src/com/ranan/practice/WashMachine.java", 3, 14],
  ["home-tv", "08-interface/src/com/ranan/practice/Television.java", 3, 14],
  ["home-air", "08-interface/src/com/ranan/practice/AirCondition.java", 3, 14],
  ["home-controller", "08-interface/src/com/ranan/practice/SmartHomeControl.java", 5, 44],
  ["home-test", "08-interface/src/com/ranan/practice/Test.java", 3, 32],
  ["inner-outer", "09-more-advanced-oop2/src/com/ranan/innerclass/Outer.java", 3, 34],
  ["inner-member-demo", "09-more-advanced-oop2/src/com/ranan/innerclass/InnerClassDemo1.java", 3, 14],
  ["inner-heart", "09-more-advanced-oop2/src/com/ranan/innerclass/People.java", 3, 19],
  ["inner-static-outer", "09-more-advanced-oop2/src/com/ranan/innerclass2/Outer.java", 3, 15],
  ["inner-static-demo", "09-more-advanced-oop2/src/com/ranan/innerclass2/InnerClassDemo.java", 3, 8],
  ["inner-animal", "09-more-advanced-oop2/src/com/ranan/innerclass3/Animal.java", 3, 5],
  ["inner-anon-animal", "09-more-advanced-oop2/src/com/ranan/innerclass3/Test.java", 3, 16],
  ["inner-anon-interface", "09-more-advanced-oop2/src/com/ranan/innerclass3/Test2.java", 3, 27],
  ["inner-listener", "09-more-advanced-oop2/src/com/ranan/innerclass3/Test3.java", 18, 35],
  ["inner-sort", "09-more-advanced-oop2/src/com/ranan/innerclass3/Test4.java", 17, 45],
  ["inner-stu", "09-more-advanced-oop2/src/com/ranan/innerclass3/Stu.java", 3, 59],
  ["pet-trainable", "09-more-advanced-oop2/src/com/ranan/practice/Trainable.java", 3, 5],
  ["pet-base", "09-more-advanced-oop2/src/com/ranan/practice/Pet.java", 3, 44],
  ["pet-cat", "09-more-advanced-oop2/src/com/ranan/practice/Cat.java", 3, 29],
  ["pet-dog", "09-more-advanced-oop2/src/com/ranan/practice/Dog.java", 3, 29],
  ["pet-comparator", "09-more-advanced-oop2/src/com/ranan/practice/PetScoreComparator.java", 5, 10],
  ["pet-test", "09-more-advanced-oop2/src/com/ranan/practice/Test.java", 5, 36],
  ["fn-intro", "10-lambda/src/com/ranan/lambda/LambdaDemo1.java", 3, 38],
  ["fn-sort", "10-lambda/src/com/ranan/lambda/LambdaDemo2.java", 17, 50],
  ["fn-static", "10-lambda/src/com/ranan/method1reference/Demo1.java", 5, 27],
  ["fn-stu", "10-lambda/src/com/ranan/method1reference/Stu.java", 60, 63],
  ["fn-instance", "10-lambda/src/com/ranan/method1reference/Demo2.java", 6, 22],
  ["fn-constructor", "10-lambda/src/com/ranan/method1reference/Demo3.java", 3, 50],
  ["poly-cast", "06-advanced-oop/src/com/ranan/polomorphsm2/Test.java", 3, 22],
  ["str-create", "11-string-and-arraylist/src/com/ranan/stringdemo/StringDemo1.java", 5, 25],
  ["str-pool", "11-string-and-arraylist/src/com/ranan/stringdemo/StringDemo1.java", 27, 37],
  ["str-equals", "11-string-and-arraylist/src/com/ranan/stringdemo/StringDemo1.java", 39, 50],
  ["str-mask", "11-string-and-arraylist/src/com/ranan/stringdemo/StringDemo1.java", 52, 56],
  ["list-basics", "11-string-and-arraylist/src/com/ranan/arraylistdemo/ArrayListDemo.java", 5, 20],
  ["list-mutate", "11-string-and-arraylist/src/com/ranan/arraylistdemo/ArrayListDemo.java", 21, 29],
  ["gui-frame", "12-GUI/src/com/ranan/gui/JFrameDemo1.java", 5, 22],
  ["gui-flow", "12-GUI/src/com/ranan/gui/FlowLayoutExample.java", 6, 22],
  ["gui-border", "12-GUI/src/com/ranan/gui/BorderLayoutExample.java", 6, 22],
  ["gui-grid", "12-GUI/src/com/ranan/gui/GridLayoutExample.java", 6, 23],
  ["gui-box", "12-GUI/src/com/ranan/gui/BoxLayoutExample.java", 6, 26],
  ["gui-action", "12-GUI/src/com/ranan/event/Test.java", 8, 30],
  ["gui-keys", "12-GUI/src/com/ranan/event/Test.java", 32, 51],
  ["gui-listener-class", "12-GUI/src/com/ranan/event/Test2.java", 7, 45],
  ["gui-self", "12-GUI/src/com/ranan/event/LoginFrame.java", 8, 40],
  ["gui-self-main", "12-GUI/src/com/ranan/event/Test3.java", 3, 10],
  ['exceptions-01','13-collection/src/com/ranan/exception/ExceptionDemo1.java',1,35],
  ['exceptions-02','13-collection/src/com/ranan/exception/ExceptionDemo2.java',1,23],
  ['exceptions-03','13-collection/src/com/ranan/exception/AgeIllegalException.java',1,13],
  ['exceptions-04','13-collection/src/com/ranan/exception/ExceptionDemo5.java',1,28],
  ['exceptions-05','13-collection/src/com/ranan/exception/ExceptionDemo4.java',1,25],
  ['generics-01','13-collection/src/com/ranan/genericity/MyArrayList.java',1,21],
  ['generics-02','13-collection/src/com/ranan/genericity2/Data.java',1,9],
  ['generics-03','13-collection/src/com/ranan/genericity3/GenericDemo5.java',1,27],
  ['generics-04','13-collection/src/com/ranan/genericity4/GenericDemo6.java',1,33],
  ['collections-01','13-collection/src/com/ranan/collection/CollectionDemo1.java',1,29],
  ['collections-02','13-collection/src/com/ranan/collection/CollectionTravelDemo4.java',1,35],
  ['collections-03','13-collection/src/com/ranan/linklist/LinkListDemo1.java',1,22],
  ['collections-04','13-collection/src/com/ranan/practice1/MovieService.java',1,35],
  ['collections-05','14-map-stream/src/com/ranan/hashset/SetDemo1.java',1,35],
  ['collections-06','14-map-stream/src/com/ranan/map/MapDemo1.java',1,21],
  ['collections-07','14-map-stream/src/com/ranan/practice/Test.java',1,35],
  ['collections-08','14-map-stream/src/com/ranan/map/MapTraverseDemo3.java',1,35],
  ['streams-01','14-map-stream/src/com/ranan/stream/StreamDemo1.java',1,34],
  ['streams-02','14-map-stream/src/com/ranan/stream/StreamDemo2.java',1,31],
  ['streams-03','14-map-stream/src/com/ranan/stream/StreamDemo4.java',1,35],
  ['streams-04','14-map-stream/src/com/ranan/test/CardComparator.java',1,26],
  ['streams-05','14-map-stream/src/com/ranan/stream/StreamDemo3.java',1,35],
  ['io-01','15-file-io/src/com/ranan/demo1file/FileDemo1.java',1,35],
  ['io-02','15-file-io/src/com/ranan/demo6copy/CopyDemo2.java',1,35],
  ['io-03','15-file-io/src/com/ranan/demo7filereader/FileReaderDemo1.java',1,24],
  ['io-04','15-file-io/src/com/ranan/demo11bufferedwriter/BufferedTest2.java',1,35],
  ['io-05','15-file-io/src/com/ranan/demo14commonsioframe/CommonsIoDemo1.java',1,18],
  ['io-06','15-file-io/src/com/ranan/demo12inputstreamreader/Demo1.java',1,26],
  ['threads-01','16-thread/src/com/ranan/demo1create/ThreadDemo1.java',1,26],
  ['threads-02','16-thread/src/com/ranan/demo4synchronized_code/Account.java',1,30],
  ['threads-03','16-thread/src/com/ranan/demo7executorService/ExecutorServiceDemo1.java',1,35],
  ['threads-04','16-thread/src/com/ranan/demo8test/ThreadTest.java',1,35],
  ['threads-05','16-thread/src/com/ranan/demo8test/PeopleGetRedPacket.java',1,35],
  ['network-01','17-net/src/com/ranan/demo1inetaddress/InetAddressDemo1.java',1,31],
  ['network-02','17-net/src/com/ranan/demo2udp1/UDPClientDemo1.java',1,27],
  ['network-03','17-net/src/com/ranan/demo4tcp1/TCPServiceDemo2.java',1,27],
  ['network-04','17-net/src/com/ranan/demo7tcp4/ServerReader.java',1,35],
  ['network-05','17-net/src/com/ranan/demo7tcp4/TCPServiceDemo2.java',1,25],
  ['reflection-01','18-junit-reflect-annotation-proxy/src/com/ranan/demo1junit/StringUtilTest.java',1,32],
  ['reflection-02','18-junit-reflect-annotation-proxy/src/com/ranan/demo2reflect/ReflectDemo1.java',1,19],
  ['reflection-03','18-junit-reflect-annotation-proxy/src/com/ranan/demo2reflect/SaveObjectFrame.java',1,32],
  ['reflection-04','18-junit-reflect-annotation-proxy/src/com/ranan/demo3annotation/AnnotationDemo3.java',1,35],
  ['reflection-05','18-junit-reflect-annotation-proxy/src/com/ranan/demo3annotation/AnnotationDemo4.java',1,35],
  ['reflection-06','18-junit-reflect-annotation-proxy/src/com/ranan/demo5proxy2/ProxyUtil.java',1,33],
  ['reflection-07','18-junit-reflect-annotation-proxy/src/com/ranan/demo5proxy2/UserServiceImp.java',1,35],
  ['employee-01','anran-employee-sys/src/com/ranan/bean/Employee.java',1,35],
  ['employee-02','anran-employee-sys/src/com/ranan/bean/User.java',1,35],
  ['employee-03','anran-employee-sys/src/com/ranan/ui/EmployeeSystemFrame.java',70,104],
  ['employee-04','anran-employee-sys/src/com/ranan/ui/EditEmployeeUI.java',1,35],
  ['library-01','anran-library-sys/src/com/ranan/library/bean/Member.java',1,35],
  ['library-02','anran-library-sys/src/com/ranan/library/bean/VipUser.java',1,35],
  ['library-03','anran-library-sys/src/com/ranan/library/ui/UserLibrarySystemFrame.java',1,35],
  ['library-04','anran-library-sys/src/com/ranan/library/ui/AdminLibrarySystemFrame.java',1,35],
  ['chat-01','anran-network-chat-sys/src/com/ranan/gui/ChatEntryFrame.java',1,35],
  ['chat-02','anran-network-server-sys/src/com/ranan/ServerReaderThread.java',1,35],
  ['chat-03','anran-network-server-sys/src/com/ranan/PrivateHistoryStore.java',1,35],
  ['chat-04','anran-network-chat-sys/src/com/ranan/gui/ClientChatFrame.java',1,35],
  ['exam-01','19-final-exam/src/com/ranan/question1/Question1.java',1,59],
  ['exam-02','19-final-exam/src/com/ranan/question2/Question2.java',1,68],
  ['exam-03','19-final-exam/src/com/ranan/question3/Question3.java',1,31],
  ['exam-03-student','19-final-exam/src/com/ranan/question3/Student.java',1,29],
  ['exam-03-service','19-final-exam/src/com/ranan/question3/Service.java',1,81],
  ['exam-04','19-final-exam/src/com/ranan/question4/Question4.java',1,57],
  ['exam-04-liquid','19-final-exam/src/com/ranan/question4/Liquid.java',1,35],
  ['syntax-01','03-flow-control/src/com/ranan/obj/practice/VerificationCode.java',1,35],
  ['syntax-02','02-basic/src/com/ranan/obj/basic/Basic.java',1,34],
  ['syntax-03','03-flow-control/src/com/ranan/obj/practice/VerificationCode.java',1,35],
  ['syntax-builder-api','17-net/src/com/ranan/demo8api/Test2.java',1,24],
  ['syntax-time-api','17-net/src/com/ranan/demo8api/Test1.java',1,33],
  ['syntax-decimal-api','17-net/src/com/ranan/demo8api/Test3.java',1,34],
]
const generated = path.join(root, 'docs/.vitepress/theme/generated')
const downloads = path.join(root, 'docs/public/sources')
await fs.mkdir(generated, {recursive:true})
await fs.mkdir(downloads, {recursive:true})
const sources = {}
for(const [id, relative, start, end] of entries) {
  const absolute = path.resolve(sourceRoot, relative)
  if(!absolute.startsWith(sourceRoot+path.sep)) throw new Error('Source path outside configured source root')
  const code = (await fs.readFile(absolute,'utf8')).replace(/\r\n/g,'\n')
  const excerpt = code.split('\n').slice(start-1,end).join('\n')
  const options={lang:'java',themes:{light:'github-light',dark:'github-dark'}}
  sources[id]={id,path:relative,name:path.basename(relative),start,end,code,excerpt,
    html:await codeToHtml(code,options),excerptHtml:await codeToHtml(excerpt,options),
    sha256:createHash('sha256').update(code).digest('hex')}
  await fs.writeFile(path.join(downloads,id+'.java'),code)
}
await fs.writeFile(path.join(root,'docs/public/notes/flow.md'),await fs.readFile(path.join(sourceRoot,'notes/02程序流程控制.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/objects.md'),await fs.readFile(path.join(sourceRoot,'notes/03面向对象.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/advanced-oop.md'),await fs.readFile(path.join(sourceRoot,'notes/04高级面向对象.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/interfaces.md'),await fs.readFile(path.join(sourceRoot,'notes/05接口.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/oop-practice.md'),await fs.readFile(path.join(sourceRoot,'notes/06面向对象与接口实践.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/inner-classes.md'),await fs.readFile(path.join(sourceRoot,'notes/07内部类.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/functional.md'),await fs.readFile(path.join(sourceRoot,'notes/08函数式编程.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/polymorphism.md'),await fs.readFile(path.join(sourceRoot,'notes/多态.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/string-arraylist.md'),await fs.readFile(path.join(sourceRoot,'notes/09String和ArrayList.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/gui.md'),await fs.readFile(path.join(sourceRoot,'notes/10GUI编程.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/exceptions.md'),await fs.readFile(path.join(sourceRoot,'notes/11异常.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/generics.md'),await fs.readFile(path.join(sourceRoot,'notes/12泛型.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/collections.md'),await fs.readFile(path.join(sourceRoot,'notes/13集合.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/streams.md'),await fs.readFile(path.join(sourceRoot,'notes/14Stream流.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/io.md'),await fs.readFile(path.join(sourceRoot,'notes/15文件与IO流.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/threads.md'),await fs.readFile(path.join(sourceRoot,'notes/16线程.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/network.md'),await fs.readFile(path.join(sourceRoot,'notes/17网络通信.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/reflection.md'),await fs.readFile(path.join(sourceRoot,'notes/18反射与注解.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/employee.md'),await fs.readFile(path.join(sourceRoot,'notes/实战01-人事系统.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/library.md'),await fs.readFile(path.join(sourceRoot,'notes/实战02-图书管理系统.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/chat.md'),await fs.readFile(path.join(sourceRoot,'notes/实战03-网络聊天室.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/final-exam.md'),await fs.readFile(path.join(sourceRoot,'notes/19期末测试.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/syntax.md'),await fs.readFile(path.join(sourceRoot,'notes/语法.md'),'utf8'))
await fs.writeFile(path.join(root,'docs/public/notes/imports.md'),await fs.readFile(path.join(sourceRoot,'notes/导入.md'),'utf8'))
const original = await fs.readFile(path.join(sourceRoot,config.notesFile),'utf8')
await fs.writeFile(path.join(root,'docs/public/source-notes.md'),original)
await fs.writeFile(path.join(generated,'sources.json'),JSON.stringify(sources,null,2))
await fs.writeFile(path.join(generated,'meta.json'),JSON.stringify({
  sourceRoot:config.sourceRoot,note:config.notesFile,basicSourceCount:10,flowSourceCount:10,oopSourceCount:11,advancedSourceCount:20,interfaceSourceCount:12,practiceSourceCount:9,innerSourceCount:17,functionalSourceCount:6,polymorphismSourceCount:1,stringSourceCount:6,guiSourceCount:10,sourceCount:new Set(entries.map(e=>e[1])).size,syncedAt:new Date().toISOString()
},null,2))
console.log('已只读同步 '+new Set(entries.map(e=>e[1])).size+' 个 Java 源文件和已整理章节的原笔记；原项目未修改。')
