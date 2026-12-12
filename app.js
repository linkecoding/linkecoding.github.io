const projects = [
  [
    "小圆粒拼豆助手",
    "把照片变成拼豆图纸，按色号统计用量。",
    "从照片中提取颜色，匹配拼豆色卡并生成网格图纸。动手前可以对照库存查缺色，制作时可以在手机、平板和 Mac 上查看图纸。",
    "微信小程序 · iOS · Mac",
    "#ffe7ee",
    [
      "  xxx   xxx",
      " xrrrx xrrrx",
      "xrpprrxrrrrrx",
      "xrpwprrrrrrrx",
      "xrwprrrrrrrrx",
      "xrrrrrrrrrrdx",
      " xrrrrrrrrdx",
      "  xrrrrrrdx",
      "   xrrrrdx",
      "    xrrdx",
      "     xdx",
      "      x",
    ],
  ],
  [
    "即刻水印",
    "拍照时实时预览水印，也能给相册照片加标记。",
    "在取景时叠加时间、地点和备注，也可以从相册选图并对比原图。常用模板可以保留，下次从桌面卡片直接进入拍摄。",
    "HarmonyOS · ArkTS",
    "#e0efff",
    [
      "     xxxxx",
      " xx xgggggx",
      "xxxxxxxxxxxxx",
      "xwwwgggggoowx",
      "xgggxxxxxgggx",
      "xxxxtbbbtxxxx",
      "xttxbaabtxttx",
      "xttxbawbtxttx",
      "xttxtbbbtxttx",
      "xgggxxxxxgggx",
      "xwwgggggggggx",
      " xxxxxxxxxxx",
    ],
  ],
  [
    "NTools",
    "在浏览器里压缩、转换和拼接图片。",
    "围绕图片处理做了 11 个在线工具，涵盖尺寸调整、格式转换、视频处理和开发辅助等任务。支持中英文切换，大部分图片操作在浏览器本地完成。",
    "Next.js · React · TypeScript",
    "#fff1d4",
    [
      "    xxxxx",
      "   xtgggtx",
      "   xx   xx",
      " xxxxxxxxxxx",
      "xwyyyyyyyyyox",
      "xyoooooooooox",
      "xxxxxgggxxxxx",
      "xtttxwwwxtttx",
      "xoooxgggxooox",
      "xoooxxxxxooox",
      "xdddddddddddx",
      " xxxxxxxxxxx",
    ],
  ],
  [
    "乡味地图",
    "在异乡按家乡口味找餐馆的交互原型。",
    "选好所在城市和家乡，再按菜名、地区和人均消费筛选。可以在地图与列表之间切换，收藏感兴趣的店。原型使用虚构餐馆数据演示杭州的甘肃风味。",
    "微信小程序 · 云开发",
    "#ddf8ed",
    [
      "    xxxxx",
      "   xrrrrrx",
      "  xrpwwrrrx",
      "  xrwxxxrrx",
      "  xrrxwxrrx",
      "  xrrxxxrrx",
      "   xrrrrrx",
      "    xrrrx",
      "     xrx",
      "      x",
      "   xxxxxxx",
      "  xeeeeeeex",
      "   xxxxxxx",
    ],
  ],
];
const colors = {
  x: "#242848",
  r: "#ff5168",
  p: "#ffa2aa",
  w: "#fffef4",
  d: "#cb394e",
  g: "#a8b4cc",
  t: "#46557a",
  b: "#437aff",
  a: "#83dfff",
  o: "#ff9134",
  y: "#ffcf46",
  e: "#54dca5",
};
const dialog = document.querySelector("dialog");
projects.forEach(([name, summary, detail, tags, bg, rows], index) => {
  const card = document.createElement("button");
  card.className = "card";
  const render = (el, description) => {
    el.innerHTML =
      '<div class="art" style="--bg:' +
      bg +
      '"><canvas></canvas></div><div class="info"><h3>' +
      name +
      "</h3><p>" +
      description +
      '</p><div class="tags">' +
      tags +
      "</div></div>";
    const pixel = paint(el.querySelector("canvas"), 48, 48);
    rows.forEach((row, y) =>
      [...row].forEach((c, x) => {
        if (colors[c]) {
          const u = x * 3 + 5,
            v = y * 3 + 5;
          pixel(u, v, 3, 3, colors[c]);
          if (!index) {
            pixel(u + 1, v + 1, 1, 1, "#61173077");
            pixel(u, v, 1, 1, "#ffffff55");
          }
        }
      }),
    );
  };
  render(card, summary);
  card.onclick = () => {
    const box = dialog.querySelector("div");
    render(box, detail);
    if (index === 2)
      box
        .querySelector(".info")
        .insertAdjacentHTML(
          "beforeend",
          '<a href="https://ntools.top/">打开 NTools ↗</a>',
        );
    dialog.setAttribute("aria-label", name);
    dialog.showModal();
  };
  document.querySelector(".grid").append(card);
});
dialog.querySelector("button").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
const links = [...document.querySelectorAll("nav a")];
function highlight() {
  let current = links
    .filter(
      (a) => document.querySelector(a.hash).getBoundingClientRect().top <= 110,
    )
    .pop();
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
    current = links.at(-1);
  links.forEach((a) => a.classList.toggle("active", a === current));
}
addEventListener("scroll", highlight);
highlight();
