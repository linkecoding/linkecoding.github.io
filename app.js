const projects = [
  {
    id: "beads",
    name: "小圆粒拼豆助手",
    bg: "#ffe7ee",
    tags: "微信小程序 · iOS · Mac",
    summary:
      "把一张猫咪照片变成能照着拼的图纸，选色卡、数豆子，再预览拼好的样子。",
    detail:
      "做拼豆时，屏幕上的灰色可能对应好几种实物色号。我把色卡选择放在生成图纸之前，让创作者先限定手里能用的颜色，再决定要保留多少细节。",
    steps: [
      [
        "用手里的色卡配色",
        "这张猫咪照片用了 104 × 104 的网格。选择色卡后，可以先看耳朵和胡须在网格里是否清楚，再调整尺寸。",
      ],
      [
        "按色号核对用量",
        "放大网格，逐格修改轮廓或替换颜色。打开用量与缺料清单，可以对照库存，查看每个色号还差多少颗。",
      ],
      [
        "预览成品的质感",
        "在同一张图纸上切换平面和 3D 预览。隐藏网格后，更容易判断灰白两色能不能表现出猫脸的层次。",
      ],
    ],
  },
  {
    id: "watermark",
    name: "即刻水印",
    bg: "#e0efff",
    tags: "HarmonyOS · ArkTS · 元服务",
    summary: "给相册里的照片加标记，或在拍摄时直接记录时间、地点和现场备注。",
    detail:
      "工程巡检时，拍完一组照片再回忆每张拍在哪里，很容易弄混。我把已有照片和现场拍摄做成两个入口，拍摄时可以先检查文字的位置和可读性。",
    steps: [
      [
        "给已有照片加水印",
        "从相册选图后，可以调整文字和样式，再对照原图检查遮挡。开启记忆功能，下次就能接着用上次的设置。",
      ],
      [
        "拍摄前先看效果",
        "工作打卡、工程巡检和生活记录各有一个预设标题。选好后先看示意效果，也可以把标题改成当天的任务。",
      ],
      [
        "决定留下哪些信息",
        "日期、地点和经纬度可以分别设置。现场背景太杂时，打开增强底色，让浅色文字更容易辨认。",
      ],
    ],
  },
  {
    id: "tools",
    name: "NTools",
    bg: "#fff1d4",
    tags: "Next.js · React · TypeScript",
    summary:
      "把图片压缩、格式转换、线稿提取等 11 个工具放在一起，常用图片处理可在浏览器本地完成。",
    detail:
      "我经常需要在发布前处理项目截图。NTools 把选文件、调参数、看效果和下载放在同一个页面里。下面用乡味地图的一张菜品页演示两种不同的处理方式。",
    steps: [
      [
        "按任务找工具",
        "首页可以搜“压缩”或“转线稿”，也能按图片、视频等类别浏览。中英文界面使用相同的操作顺序。",
      ],
      [
        "对比压缩前后",
        "拿兰州酿皮这页做测试，切换原图和处理结果，重点检查正文小字和食物纹理。满意后再下载，批量处理时也能一次导出。",
      ],
      [
        "提取画面轮廓",
        "同一张截图转为线稿时，调整边缘强度和线条粗细，观察哪些细节被保留。需要继续编辑路径时，可以导出 SVG。",
      ],
    ],
    link: "https://ntools.top/zh-CN/",
  },
  {
    id: "taste",
    name: "乡味地图",
    bg: "#ddf8ed",
    tags: "微信小程序 · 云开发 · 交互原型",
    summary:
      "从一道想吃的家乡菜出发，在现在生活的城市里找餐馆。以杭州的甘肃风味为例。",
    detail:
      "人在杭州，突然想吃兰州酿皮，却未必知道该搜哪家店。我把“我在”和“家乡味”拆成两个选择，让人可以先挑菜，再看哪里有得吃。原型中的商户、地址和价格均为虚构示例。",
    steps: [
      [
        "先选城市和口味",
        "把城市设为杭州，家乡味选甘肃。可以直接搜菜名，也可以在推荐列表里找熟悉的味道。",
      ],
      [
        "从一道菜找店",
        "点开兰州酿皮，先看原料和口感，再往下看哪些店供应这道菜。即使记不清店名，也能从菜品进入。",
      ],
      [
        "决定去哪家吃",
        "以另一家面馆为例，详情页把人均价格、推荐理由和招牌菜放在一起。感兴趣的店可以收藏，方便下次再找。",
      ],
    ],
  },
];
const dialog = document.querySelector("dialog");
const box = dialog.querySelector("div");
const zoom = document.createElement("dialog");
zoom.className = "zoom";
zoom.setAttribute("aria-label", "查看大图");
document.body.append(zoom);
for (const project of projects) {
  const { id, name, bg, tags, summary, detail, steps, link } = project;
  const src = (i) => "screens/" + id + "-" + i + ".webp";
  const card = document.createElement("button");
  card.className = "card";
  card.setAttribute("aria-label", "查看" + name + "项目详情与截图");
  card.innerHTML = `<div class="art" style="--bg:${bg}">${steps.map((_, i) => `<img loading="lazy" alt="" src="${src(i)}">`).join("")}</div>
 <div class="info"><h3>${name}</h3><p>${summary}</p><div class="tags">${tags}</div><strong>查看项目与截图 →</strong></div>`;
  card.onclick = () => {
    box.innerHTML = `<div class="intro"><h3>${name}</h3><p>${detail}</p>${link ? '<a href="' + link + '" target="_blank" rel="noopener">打开 NTools ↗</a>' : ""}</div>
 <div class="steps">${steps.map(([title, text], i) => `<section><button class="shot" aria-label="放大截图 · ${title}"><img src="${src(i)}" alt="${name} · ${title}"></button><h4><b>0${i + 1}</b> ${title}</h4><p>${text}</p></section>`).join("")}</div>`;
    box.querySelectorAll(".shot").forEach(
      (btn) =>
        (btn.onclick = () => {
          zoom.replaceChildren(btn.querySelector("img").cloneNode());
          zoom.insertAdjacentHTML(
            "afterbegin",
            '<button aria-label="关闭大图">×</button>',
          );
          zoom.showModal();
        }),
    );
    dialog.setAttribute("aria-label", name);
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  document.querySelector(".grid").append(card);
}
zoom.onclick = () => zoom.close();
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
