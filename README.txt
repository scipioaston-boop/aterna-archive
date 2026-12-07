星序误差 离线资料站升级版

打开：解压整个文件夹后，双击 index.html。无需安装、联网、启动服务器或构建。
快捷键：Ctrl+K / Command+K 打开搜索；上下键选择；Enter 打开；Esc 关闭。

内容结构
- pages/s01.html 至 s70.html：原站 18 章、70 节正文，逐节原样保留。
- entries/：34 份主典与专题文档的独立阅读页。《AEr：设定集》 为主典裁决来源。
- network.html：九个区域与四个关键城市的信息节点，支持点击、键盘和下拉选择。
- data/site-data.js：条目清单、检索摘要、侧栏信息、节点及连线、城市时差。
- app.js / style.css：交互及灰蓝白视觉，全部使用本地资源。
- 百科.html：原单页版本保留，不属于新版导航。

提案与时钟
节点位置不表示地理；连线为 [P] 展示提案，不声称已确认网络或航路。
所有时差为 [P]，使用需求文件的起始值；洛槐、枫泾随烟浔浦为 +01:00。
本机 UTC 是演示中的奥林匹斯基准，其他节点按相对偏移计算；不是世界观的真实时间。
原始示例时差与其他版本地图经度可能不符，未擅自推定行星自转或修改正典。
搜索覆盖标题、章节、正文摘要，长篇文档内部可使用浏览器 Ctrl+F。
缺失覆盖等元数据保留 [P]；节点状态为文档摘要，不是实时遥测。

新增章节
1. 复制 pages 中一个页面，另取未使用文件名，保留相对链接前缀 ../。
2. 修改标题、article.content、面包屑、相邻条目和 body 的 data-entry 唯一标识。
3. 在 site-data.js 的 sections（或 entries）中增加同标识条目；填写 path、title、chapter、text、coverage、clockNode、nodeIds、quickFacts。
4. 在首页相应章节下增加链接，并更新相邻页面导航。目录和正文是静态 HTML，JavaScript 只增强交互。

新增节点
在 site-data.js 的 nodes 中增加唯一 id、cn、en、kind、offset、x、y、coverage、function、status、facts。
坐标使用 1040×680 画布；连线在 edges 中写入已有节点 id（a、b）及 trunk / trade / relay 类型。
节点图、下拉选择、侧栏和时差表自动读取该数据。未经确认的关系与时差必须继续标记 [P]。

维护提示
布局采用系统字体。支持手机、键盘焦点、减少动态效果和打印模式。
独立条目总加载体积目标小于 200 KB；新增大量内容时需复核共享数据体积。
不要添加 CDN、fetch 本地 JSON 或 ES Module 导入，以保持 file:// 可用。
