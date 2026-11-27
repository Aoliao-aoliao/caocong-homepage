# 草丛噜噜噜 の 个人主页

一个好看的单页个人主页：玻璃质感卡片、实时时钟、飘动的 3D 几何体和粒子、可切换的网站分组。纯静态文件，不需要构建，不需要服务器，丢到任何静态托管上就能用。

在线预览：<https://my.jhyt1.com/>

![预览](og.jpg)

## 特点

- **纯静态**：没有后台、没有数据库、没有构建步骤，改完文件直接上传。
- **网站列表好改**：所有按钮都在 `sites.js` 一个文件里，一行一个。
- **标签切换**：网站多了可以分组，自动变成可点击切换的标签，卡片不会越来越长。
- **自适应**：手机、平板、各种分辨率的电脑屏幕都调过；矮屏幕上时钟会自动缩小，尽量一屏放下。
- **低配保护**：访客设备太弱或开了省流量模式时，自动关掉 3D 和粒子特效，只留背景和卡片。
- **SEO 齐全**：标题、描述、分享预览图、站点地图、结构化数据都已配好。

## 快速开始

1. 点右上角 **Fork**，把仓库复制到你自己的账号下。
2. 按下面的「改成你自己的」修改内容。
3. 部署（任选一种）：
   - **Cloudflare Pages**：新建项目，连接你的仓库，构建命令留空，输出目录填 `/`。以后每次提交都会自动上线。
   - **GitHub Pages**：仓库 Settings → Pages，选择 `main` 分支根目录。
   - 其他任何静态托管：把整个文件夹传上去即可。

## 改成你自己的

| 想改什么 | 改哪里 |
|---|---|
| 网站按钮、分组、标签 | `sites.js`，文件开头有详细说明 |
| 名字、签名、简介、页脚 | `index.html`，搜索对应的文字直接替换 |
| 头像 | 替换 `images/avatar.webp`（支持动图） |
| 手机端右上角的小人物 | 替换 `images/mascot.webp`（透明背景），不想要就删掉 `index.html` 里的 `mascot-anchor` 那一段 |
| 背景图 | 电脑端 `background.jpg`，手机端 `mobile.jpg` |
| 浏览器标签页图标 | `favicon.png` 和 `apple-touch-icon.png` |
| 分享预览图 | `og.jpg`（1200×630） |
| 域名和 SEO | `index.html` 里把 `my.jhyt1.com` 全部换成你的域名，`robots.txt` 和 `sitemap.xml` 同样替换 |

改了 `sites.js` 里的网站后，记得把 `index.html` 中 `<noscript>` 里的那份链接列表也同步一下，那是给搜索引擎看的。

### sites.js 写法示例

```js
const SITES = [
  // 不带标题的组：一直显示
  [
    { name: "GitHub", url: "https://github.com/你的用户名", icon: "github", color: "orange" },
  ],
  // 带标题的组：两个或以上时会变成可切换的标签
  {
    title: "我的小站",
    icon: "home",
    items: [
      { name: "博客", url: "https://example.com", icon: "blog", color: "pink", desc: "鼠标悬停时显示的说明" },
    ],
  },
];
```

可用的图标和颜色都写在 `sites.js` 开头的注释里。

## 本地预览

不要直接双击 `index.html`，浏览器会拦掉主脚本，特效不会动。请用本地服务器打开：

- Windows：双击 `本地预览.bat`（需要已安装 Python）。
- 其他系统：在文件夹里运行 `python -m http.server 8799`，然后访问 <http://localhost:8799/>。

## 小技巧

- 网址后面加 `?lite=1` 可以强制进入精简模式，查看低配设备上的效果；加 `?lite=0` 强制关闭保护。
- 每个标签下放 8 个以内的网站最好看。

## 文件说明

```
index.html          页面本体
sites.js            网站列表配置（最常改的文件）
sites-render.js     把配置渲染成按钮和标签
sites.css           按钮、标签、小人物等样式
adaptive.css / .js  屏幕高度自适应
lite.js             低配设备保护
_astro/             页面主脚本和基础样式（时钟、3D、粒子等）
fonts/ images/      字体和图片
_headers            Cloudflare Pages 的缓存和安全头配置
robots.txt / sitemap.xml  给搜索引擎的文件
```

## 用到的开源项目

- [three.js](https://threejs.org/)：3D 几何体
- [GSAP](https://gsap.com/)：动画
- [Tailwind CSS](https://tailwindcss.com/)：样式
- [Righteous](https://fonts.google.com/specimen/Righteous)：时钟字体

## 许可

代码以 [MIT 许可](LICENSE) 开源：可以自由使用、修改、分发，保留许可文件里的版权声明即可。

许可只适用于代码。仓库里的个人内容不在范围内，发布你自己的站点前请替换成你自己的：名字「草丛噜噜噜」、头像和小人物（`images/`）、背景图、图标、分享图，以及 `sites.js` 和 `index.html` 里的个人链接。

---

觉得不错的话，点个 Star 支持一下。
