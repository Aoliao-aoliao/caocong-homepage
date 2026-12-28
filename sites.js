// ============ 网站链接配置 ============
// 注意：增删或改了这里的网站后，index.html 里 <noscript> 的那份链接列表、以及 <script type="application/ld+json"> 里的 sameAs 也要同步改（给搜索引擎看的）。
// 增删网站只需要改这个列表，一行一个。
// 每一组可以写成 [ ... ]，也可以写成 { title: "小标题", items: [ ... ] }。
// 带小标题的组有两个或以上时，会变成可以点击切换的标签，一次只显示一组；只有一个时，标题显示在分割线中间。
// 标签前面的小图标写在 icon 里（可不写），可选的图标和下面按钮的一样。
//   name  : 按钮上显示的名字
//   url   : 点击后打开的网址
//   icon  : 图标，可选 github / telegram / server / bilibili / blog / cloud / image / compass / chart / music / link /
//           home / mail / star / code / play / chat / folder / heart / download / book / lock / card / clock / apps
//   desc  : 一句话说明这个站是什么。鼠标停在按钮上会显示，搜索引擎也会读（可不写）
//   dot   : 写 dot: true 会在名字后面加一个呼吸的小亮点（可不写）
//   color : 悬停发光颜色（可不写，自动轮换），可选 orange / amber / pink / rose / purple / blue / cyan / green / white
const SITES = [
  // 第一组：个人账号
  [
    { name: "GitHub", url: "https://github.com/Aoliao-aoliao", icon: "github",   color: "orange", desc: "草丛噜噜噜的 GitHub 开源代码仓库" },
    { name: "找我",   url: "https://t.me/ccgfkf",              icon: "telegram", color: "blue", dot: true, desc: "通过 Telegram 联系草丛噜噜噜" },
  ],

  // 第二组：自己搭的站点
  {
    title: "我的小站",
    icon: "home",
    items: [
      { name: "博客",       url: "https://blog.adbog.com",  icon: "blog",    color: "pink", desc: "草丛的个人博客：技术笔记与折腾记录" },
      { name: "导航",       url: "https://link.adbog.com",  icon: "compass", color: "purple", desc: "草丛的网址导航：常用网站与工具收藏" },
      { name: "网盘",       url: "https://cloud.adbog.com", icon: "cloud",   color: "cyan", desc: "草丛的网盘：在线文件存储与分享" },
      { name: "图床",       url: "https://image.adbog.com", icon: "image",   color: "rose", desc: "草丛的图床：免费图片上传与外链" },
      { name: "看图",       url: "https://img.noyc.eu",     icon: "star",    color: "pink", desc: "草丛看图：二次元插画、动漫壁纸与美图分享" },
      { name: "虚拟卡",     url: "https://fk.noyc.eu",      icon: "card",    color: "orange", desc: "虚拟卡：虚拟信用卡开卡服务" },
      { name: "服务器监控", url: "https://status.cccw.xyz",    icon: "server",  color: "amber", desc: "服务器监控：VPS 探针与在线状态面板" },
    ],
  },

  // 第三组：对外提供服务的项目
  {
    title: "我的项目",
    icon: "apps",
    items: [
      { name: "聚合登录",   url: "https://u.adbog.com",       icon: "lock",  color: "blue", desc: "草丛聚合登录：QQ、微信、微博等第三方账号一站式登录接口" },
      { name: "公益机器人", url: "https://bot.noyc.eu",       icon: "chat",  color: "green", desc: "草丛公益机器人：免费的 Telegram 私聊转发机器人托管" },
      { name: "邮箱",       url: "https://github.com/Aoliao-aoliao/caocong-mail",            icon: "mail",  color: "rose", desc: "草丛 Mail：支持 IMAP、POP3、SMTP 的企业与个人邮箱" },
      { name: "临时邮箱",   url: "https://app.513399.xyz",    icon: "clock", color: "purple", desc: "临时邮箱：免注册、打开即用的一次性邮箱" },
    ],
  },
];
