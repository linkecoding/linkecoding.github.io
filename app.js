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
    video: {
      src: "media/watermark.mp4",
      poster: "screens/watermark-cover.jpg",
      duration: 20,
      portrait: true,
    },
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
  {
    id: "hydra",
    name: "吨吨喝水",
    tags: "macOS · SwiftUI · 菜单栏应用",
    cover: "screens/hydra-cover.webp",
    video: { src: "media/hydra.mp4", duration: 15 },
    summary:
      "喝完一杯，点一下 Mac 菜单栏里的水滴。记下这杯水，顺手看看今天还差多少。",
    detail:
      "写代码时，我希望记一杯水和看一眼时间一样简单。于是我把常用杯量、今日进度和下次提醒都放进菜单栏，想回顾一周的记录时再打开趋势图。无需登录，记录保存在本机。",
    steps: [
      [
        "一杯水，点一下",
        "把常用的杯子容量设成快捷选项。比如喝完 250 毫升，点一次就能看到今日总量从 600 变成 850 毫升。",
      ],
      [
        "让提醒跟着作息走",
        "设好起床和休息时间，再选提醒间隔与次数上限。碰上会议，可以让它稍后再提醒。",
      ],
      [
        "回看饮水节奏",
        "在日、周、月、年视图之间切换，查看每天的饮水量和每一笔记录。想自己做统计，也可以导出 CSV。",
      ],
    ],
  },
];
const miniTools = [
  {
    id: "pop",
    name: "照片出框",
    bg: "#f5e3dd",
    tags: "本地抠图 · Canvas 合成",
    summary: "让一簇白花越过相框。选一张照片，就能做出带立体感的 3:4 相片。",
    detail:
      "花瓣看起来能伸出画面，关键在于哪一片压住边框，哪一片留在框内。我把照片拆成背景和主体两层，中间夹一张相框，再用阴影表现距离。",
    steps: [
      [
        "从一张花照开始",
        "选择照片后，工具在本机找出主体。遇到细碎花瓣或枝叶，可以缩小识别范围，再用画笔补回漏掉的边缘。",
      ],
      [
        "让花瓣探出深色边框",
        "深色底衬出白花的轮廓。调整主体位置、出框幅度和投影，让几片花瓣自然地盖住边框。",
      ],
      [
        "换一张浅灰底纸",
        "换成浅灰色，阴影会更清楚。成片按 1080 × 1440 像素导出，可以保存到相册，或带到笔记编辑页。",
      ],
    ],
  },
  {
    id: "gold",
    name: "浮光跃金",
    bg: "#f9eacd",
    tags: "光影暗房 · Canvas 2D",
    summary: "同一片湖面，调出金色倒影、琥珀暮色或清透暖光。照片留在本机处理。",
    detail:
      "我想留下傍晚那种局部发亮的感觉。山谷、公路和白花的亮度差别很大，所以工具会参考原片亮度，再让人单独控制高光、柔光和星芒。",
    steps: [
      [
        "落日熔金 · 公路",
        "把公路两侧的山体调成琥珀色，保留路面的暗部。左右两张图可以直接比较暖色对远山和近景的影响。",
      ],
      [
        "浮光跃金 · 湖面",
        "从中间分界线看调色前后，注意雪山、云层和水中倒影。想让水面更亮，可以单独增加金色高光。",
      ],
      [
        "清透暖光 · 白花",
        "浅色主体容易丢失细节。换用更轻的暖色，调低柔光，再对照原图检查花瓣上的纹理。",
      ],
    ],
  },
  {
    id: "cats",
    name: "猫猫收集册",
    bg: "#ffe6cb",
    tags: "端侧识别 · 图像分割 · 相遇手帐",
    summary:
      "路边碰见的这只猫，上次是不是见过？拍照为它建档，把每次偶遇收进同一本手帐。",
    detail:
      "同一只猫换个角度，可能看起来完全不同。工具会在本机识别猫咪、分离背景，再把相似的旧照片找出来。是否属于同一只猫，最后由拍照的人决定。",
    steps: [
      [
        "给新朋友起名",
        "选一张主角清楚的单猫照片。识别成功后，给它取个名字，就有了第一条相遇记录。",
      ],
      [
        "留住这次偶遇",
        "照片可以按名字搜索、按时间排序，也能标记心动收藏。猫咪数量和相遇照片分别统计。",
      ],
      [
        "是不是老朋友？",
        "遇到相似的猫，工具会并排展示新旧照片。确认是老朋友后，照片会添进原档案，猫咪总数保持不变。",
      ],
    ],
  },
  {
    id: "walk",
    name: "人格漫游",
    bg: "#e0efe1",
    tags: "互动问答 · 16 型图鉴",
    summary:
      "从 93 道日常选择里，看看自己的四个偏好维度，哪一项明显，哪一项接近均衡。",
    detail:
      "我在 MskTmi/MBTI 开源题库的基础上修订了部分题目，重新设计了答题和解读页面。比起只显示四个字母，我更想让人看见答案是怎样分布的。结果仅供自我探索。",
    steps: [
      [
        "从日常选择开始",
        "每次只展示一道题。中途可以停下来，下次接着答。返回修改答案时，原来的选择会被替换。",
      ],
      [
        "把此刻的自己留下来",
        "完成后可以在历史手记中回看结果。隔一段时间再答，看看自己的选择有没有变化。",
      ],
      [
        "读懂四个维度",
        "以 ENFP 为例，四条比例尺分别对应四组偏好。票数相同时会标明均衡，解读还提供成长提醒和探索方向。",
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
for (const project of [...projects, ...miniTools]) {
  const { id, name, bg, tags, summary, detail, steps, link, cover, video } =
    project;
  const src = (i) => "screens/" + id + "-" + i + ".webp";
  const card = document.createElement("button");
  card.className = cover ? "card feature" : "card";
  card.id = id;
  card.setAttribute("aria-label", "查看" + name + "项目详情与截图");
  const preview = cover
    ? `<img class="cover" loading="lazy" alt="" src="${cover}">`
    : `<div class="art" style="--bg:${bg}">${steps.map((_, i) => `<img loading="lazy" alt="" src="${src(i)}">`).join("")}</div>`;
  const media = video
    ? `<div class="preview-media">${preview}<span class="duration">▶ 0:${video.duration}</span></div>`
    : preview;
  card.innerHTML = `${media}<div class="info"><h3>${name}</h3><p>${summary}</p><div class="tags">${tags}</div><strong>${video ? `观看 ${video.duration} 秒演示与截图` : "查看项目与截图"} →</strong></div>`;
  card.onclick = () => {
    dialog.classList.toggle("wide-shots", Boolean(cover));
    box.innerHTML = `<div class="${video?.portrait ? "portrait-intro" : "overview"}"><div class="intro"><h3>${name}</h3><p>${detail}</p>${link ? '<a href="' + link + '" target="_blank" rel="noopener">打开 NTools ↗</a>' : ""}</div>
 ${video ? `<video controls playsinline preload="none" aria-label="${name}功能演示" poster="${video.poster || cover}" src="${video.src}"></video>` : ""}</div>
 <div class="steps">${steps.map(([title, text], i) => `<section><button class="shot" aria-label="放大截图 · ${title}"><img src="${src(i)}" alt="${name} · ${title}"></button><h4><b>0${i + 1}</b> ${title}</h4><p>${text}</p></section>`).join("")}</div>`;
    box.querySelectorAll(".shot").forEach(
      (btn) =>
        (btn.onclick = () => {
          box.querySelector("video")?.pause();
          zoom.classList.toggle("wide-shots", Boolean(cover));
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
  document
    .querySelector(
      miniTools.includes(project) ? "#xiaohongshu .grid" : "#projects .grid",
    )
    .append(card);
}
dialog.onclose = () => box.querySelector("video")?.pause();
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
