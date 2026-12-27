# A-SOUL六周年装扮

[**打开在线图册**](https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/)　·　[下载完整离线版 ZIP · 约 118 MB](https://github.com/secmon0201/A-SOUL-6th-Anniversary-Outfits/archive/refs/heads/main.zip)　·　[浏览舞台截图](https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/#ref)

嘉然的异色靴、乃琳的左肩羽章、贝拉的兔耳礼帽，换到背面和侧面是什么样子？这本非官方同人设定集根据 41 张 A-SOUL 舞台截图整理。每个视角、每张表情和每件配件分别绘制，再用 HTML 拼成可放大的对照图册。

## 本地下载与文件索引

**[下载完整图册 ZIP（约 118 MB）](https://github.com/secmon0201/A-SOUL-6th-Anniversary-Outfits/archive/refs/heads/main.zip)**　完整解压，打开根目录的 `index.html`，即可断网浏览。只需要部分素材时，按下表进入对应目录。

| 查找内容 | 入口 |
| --- | --- |
| 单人透明 PNG | [嘉然 14 张](图稿/嘉然/) · [乃琳 14 张](图稿/乃琳/) · [贝拉 14 张](图稿/贝拉/) |
| 整板与单件 | [6 张高清整板](整板/) · [12 件留边配件](独立配件/) |
| 舞台与校对 | [41 张舞台截图](截图/) · [衣装局部对照](分解/) · [手部放大图](检查/) |
| 版本与说明 | [历史版本](https://github.com/secmon0201/A-SOUL-6th-Anniversary-Outfits/releases) · [校对说明](docs/校对说明.md) · [逐图提示词](docs/逐图提示词.md) |

[![贝拉、嘉然、乃琳三人正面同角度对照，点击进入交互图册](docs/overview.webp)](https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/)

## 按角色查找

| 人物 | 服装辨认点 | 局部对照 | 横版设定板 |
| --- | --- | --- | --- |
| [嘉然 Diana](https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/#D) | 羽饰鼓帽、金谱号、木马挂坠、异色靴 | [10 组细节](https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/#D-detail) | [3200 × 1800 PNG](整板/嘉然_设定整板.png) |
| [乃琳 Eileen](https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/#E) | 木马礼帽、左肩羽章、爪印钥匙、双色领结 | [10 组细节](https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/#E-detail) | [3200 × 1800 PNG](整板/乃琳_设定整板.png) |
| [贝拉 Bella](https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/#B) | 兔耳礼帽、怀表领结、白兔腰章、A 形发夹 | [10 组细节](https://secmon0201.github.io/A-SOUL-6th-Anniversary-Outfits/#B-detail) | [3200 × 1800 PNG](整板/贝拉_设定整板.png) |

## 三人同角度对照

- **[四视图总览](整板/三人_四视图总览.png)**　每人正面、左侧、右侧、背面各一张。左右按角色本人区分。画面中的相对高度含帽饰，不能用于推算真实身高。
- **[表情总览](整板/三人_表情总览.png)**　每人六张。开口唱、闭眼笑参考舞台神态，眨眼、惊讶、害羞、忍喷嚏为同人补画。
- **[配件总览](整板/三人_配件总览.png)**　每人四件。配件卡可对照穿戴位置，并提供 [1600 × 1600 透明留边版](独立配件/)。

在图册内点图片可放大，滚轮或双指缩放，拖动平移，方向键切换同组图，按 Esc 关闭。点色卡可复制色值。每人页面的「自检」附有四个方向的手部放大图。

## 修改网页

浏览图册无需服务器或 Node.js。移动文件时请保留图片与网页之间的相对路径。

网页源码位于 [src](src/)。修改 [模板](src/template.html)、[样式](src/style.css)、[交互脚本](src/app.js) 或 [图册数据](src/gallery.json) 后，用 Node.js 18 或更高版本执行以下命令，无需安装第三方包。

```sh
node tools/build.mjs
node tools/check.mjs
```

第一条命令重建网页入口。第二条命令检查入口与源码是否一致，核对图像路径、尺寸、透明通道、参考编号和截图文件摘要。整板 PNG 是本版的静态导出，修改网页时不会自动更新。

## 来源与使用范围

全身、表情和配件使用 ChatGPT Image 辅助绘制，共 42 张透明 PNG。舞台光、动态衣褶、被遮挡的接缝和部分微小花纹存在不确定性，具体推断见[校对说明](docs/校对说明.md)与[逐图提示词](docs/逐图提示词.md)。

本项目为非官方同人整理。网页与工具代码采用 [MIT 许可证](LICENSE)。角色、服装设计、标识、截图、图稿及其衍生图片不包含在代码许可内，详见[素材说明](NOTICE.md)。
