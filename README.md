# 雪落吕院

[打开吕梁学院雪景漫游](https://kernova-dev.github.io/snow-at-llu/)

从学院路南门出发，沿大明湖西岸走上吕子桥，经过英雄广场，走进逸夫图书馆二楼门厅。可以点“自动漫游”，也可以在地图上选择 19 个地点，自由逛校园。

手机打开即横屏，轻触加载画面或开始操作即可向浏览器申请全屏。部分浏览器会保留地址栏。可从系统浏览器菜单选择“安装应用”或“添加到主屏幕”，支持的手机下次点图标即可直接横屏全屏启动。右上角可退出横屏或单独切换全屏。拖动左下角摇杆移动，滑动画面环顾，双指缩放。

桌面端用 W A S D 行走、鼠标拖动环顾，按 G 自由环顾，Esc 退出，M 打开地图，F 全屏。右上角可开启环境音，更换天色和雪量。

- 默认使用与电脑相同的高清贴图，先进入校园再按张补充细节。手机持续掉帧时会自动调节绘制分辨率。点右上角的问号，随时可在“自动调节”和“固定高清”之间切换，保留当前机位。
- [固定高清版](https://kernova-dev.github.io/snow-at-llu/?quality=full) 适合性能充足的设备，固定高分辨率绘制。
- [轻量版](https://kernova-dev.github.io/snow-at-llu/?quality=lite) 降低贴图分辨率和图形负担，适合较慢的网络或设备。
- 建议使用支持 WebGL 2 且开启图形加速的浏览器。如果应用内网页无法显示三维场景，请用系统浏览器打开。

![从吕子桥看逸夫图书馆](media/snow-at-llu.jpg)

## 创作说明

本项目为独立创作的三维冬景体验，与校方无隶属关系。布局与外观参考[校方地图](https://www.llu.edu.cn/info/1321/6961.htm)、[楼宇位置图和南门照片](https://www.naea.edu.cn/eportal/fileDir/library/resource/cms/article/82787/99786/2021101110100573029.pdf#page=99)、[校园雪景](https://xxyxdjyc.llu.edu.cn/info/1271/3971.htm)、[湖边及迎新实景](https://kygcx.llu.edu.cn/info/1342/25614.htm)、[图书馆入口](https://xxyxdjyc.llu.edu.cn/info/1091/16752.htm)、[读者手册](https://pjb.llu.edu.cn/__local/5/5A/DA/F4CCC82BB19E0409B853177EE0D_042DF5E9_DAA78.pdf#page=3)、[体育场馆](https://tyx.llu.edu.cn/info/1560/9333.htm)和[校园餐厅](https://hqc.llu.edu.cn/info/1697/6691.htm)等公开资料。楼高、楼距和绿化为估算，图书馆二楼室内陈设为推测复原。画册为参考实景生成的独立作品。请勿用作实地导航。

## 素材说明

- 网页使用 Three.js，见 [MIT 许可](THREE-LICENSE.txt)。
- 天空及表面材质来自 [Poly Haven](https://polyhaven.com/license) 的 CC0 资源。使用了 belfast_sunset_puresky、snow_01、snow_02、snow_05、asphalt_snow、brick_pavement_02、granite_tile、granite_tile_03、bark_willow、concrete_tile_facade、wood_planks_grey、red_brick_03、fir_tree_01、marble_01、terrazzo_tiles 和 wood_table_001。窗内布景及部分冬季树枝使用本项目生成的纹理。
- 环境声根据 BigSoundBank 的 CC0 录音剪辑混音，取自[雪地步行](https://bigsoundbank.com/on-snow-s0208.html)、[踩雪声](https://bigsoundbank.com/footstep-in-the-snow-2-s2890.html)、[木地板](https://bigsoundbank.com/steps-on-a-wooden-floor-2-s1516.html)、[硬地脚步](https://bigsoundbank.com/footsteps-shoe-on-concrete-s0514.html)和[树间风声](https://bigsoundbank.com/wind-in-a-tree-s0659.html)。
- 本仓库仅包含网页运行文件与说明。场景材质按所选画质逐步载入，画册和音效按需读取。网页无注册、无第三方统计脚本，拍照在当前设备完成。
