function paint(canvas, w, h) {
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  return (x, y, a, b, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b));
  };
}
function landscape() {
  const canvas = document.querySelector("#scene"),
    mobile = innerWidth <= 740;
  const h = mobile ? 240 : 160,
    w = Math.round((canvas.clientWidth * h) / canvas.clientHeight);
  const r = paint(canvas, w, h),
    x0 = Math.round(w * (mobile ? 0.61 : 0.736)),
    d = h - 160;
  let seed = 25;
  const rand = (n) =>
    Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  const ctx = canvas.getContext("2d"),
    sky = ctx.createLinearGradient(0, 0, 0, h - 40);
  sky.addColorStop(0, "#94d3ff");
  sky.addColorStop(1, "#fffbdc");
  r(0, 0, w, h, sky);
  function cloud(x, y, s) {
    for (let i = 0; i < s; i++) {
      const t = i / s,
        top =
          Math.floor(
            ((Math.sin(t * 3.14) * 0.11 +
              Math.max(0, Math.sin(t * 15 - 5)) * 0.05 +
              Math.max(0, Math.sin(t * 8 - 2)) * 0.1) *
              s) /
              2,
          ) * 2;
      r(x + i, y - top, 1, top + 1, "#fffefa");
      if (top > 4) r(x + i, y - 2, 1, 3, "#e8f6ff");
    }
    r(x - 7, y + 4, s * 0.65, 1, "#ffffffcc");
  }
  cloud(x0 - 92, d + 39, 55);
  cloud(x0 + 16, d + 43, 96);
  cloud(x0 - 130, d + 70, 100);
  cloud(-25, d + 65, 74);
  cloud(w - 44, d + 22, 56);
  for (const [x, y] of [
    [-27, 29],
    [-16, 24],
    [-4, 34],
    [28, 58],
  ]) {
    for (let j = -3; j <= 3; j++)
      r(x0 + x + j, y + d - Math.ceil(Math.abs(j) / 2), 1, 1, "#416598");
  }
  for (let i = 0; i < w; i++) {
    const x = i - x0;
    for (let k = 0; k < 3; k++) {
      const y =
        d +
        78 +
        k * 12 +
        Math.sin(x / 23 + k * 2) * 12 +
        Math.sin(x / 8 + k) * 5 +
        Math.sin(x / 3) * 1.6 +
        rand(2);
      r(i, y, 1, 120 + d - y, ["#94c8ed", "#6aadcf", "#438faf"][k]);
      if (k === 2) r(i, y - rand(4), 1, 5, "#438faf");
    }
  }
  r(0, d + 114, w, 46, "#77cde5");
  for (let j = 0; j < w; j++)
    r(
      rand(w),
      d + rand(32) + 114,
      rand(10),
      1,
      ["#a8ebef", "#fffde0", "#59badd"][rand(3)],
    );
  const fade = ctx.createLinearGradient(
    0,
    0,
    mobile ? 0 : w * 0.61,
    mobile ? h - 72 : 0,
  );
  fade.addColorStop(0, "#eaf7ff");
  fade.addColorStop(0.59, "#e6f6fff0");
  fade.addColorStop(1, "#e6f6ff00");
  r(0, 0, w, h, fade);
  function pine(x, y, s) {
    r(x - 1, y - s, 3, s, "#284766");
    for (let i = 0; i < s * 0.9; i++) {
      const b =
        Math.floor(i * 0.24 * (0.65 + ((i % (s / 6)) / (s / 6)) * 0.5)) +
        rand(2);
      r(x - b, y - s + i, 2 * b + 1, 1, "#205675");
      r(x - b, y - s + i, b + rand(4), 1, i % 9 < 5 ? "#288583" : "#246e79");
    }
  }
  for (let j = 0; j < 30; j++)
    pine(w - rand(Math.floor(w * 0.14)), h - 25, rand(28) + 15);
  pine(w - 22, h - 26, 71);
  pine(w - 5, h - 23, 101);
  pine(w - 40, h - 25, 51);
  for (let i = 0; i < w; i++) {
    let y =
      h -
      14 +
      6 * Math.sin(i / 31) -
      17 * Math.exp(-(((i - x0) / 68) ** 2)) -
      rand(3);
    y = Math.min(y, h - 13);
    r(i, y, 1, h - y, "#94cd54");
    r(i, y, 1, rand(4) + 1, "#cceb6a");
    r(i, y + 6 + rand(5), 1, 32, "#53ae65");
    for (let j = 0; j < 5; j++)
      r(
        i,
        y + rand(h - y),
        rand(4),
        1,
        ["#288873", "#aada53", "#75c552"][rand(3)],
      );
    if (rand(8) === 1) {
      const a = y + rand(16) - 2;
      r(i, a, 1, 5, "#358866");
      r(i - 1, a, 3, 1, "white");
      r(i, a - 1, 1, 3, "white");
      r(i, a, 1, 1, rand(2) ? "#ff9644" : "#ffc400");
    }
  }
  const palette = {
    X: "#16233f",
    h: "#303550",
    l: "#50587a",
    f: "#ffc38e",
    s: "#d78559",
    b: "#3262db",
    a: "#74baff",
    n: "#203a8c",
    w: "#fff6da",
    o: "#ffac45",
    g: "#93a8c6",
  };
  function sprite(x, y, rows) {
    rows.forEach((row, i) =>
      [...row].forEach((c, j) => {
        if (palette[c]) r(x0 + x + j * 2, h + y + i * 2, 2, 2, palette[c]);
      }),
    );
  }
  r(x0 - 29, h - 26, 70, 3, "#287769");
  sprite(-24, -86, [
    "       XX  XX",
    "      XhhXXhhXXX",
    "    XXhhhhhhhhhhXX",
    "   XhhlllhhhhhhhhhX",
    "  XhllhhhhhhllhhhhX",
    "   XhhhhhhlhhhhhhhhX",
    "  XhhhXhhhhhhhhhhhhX",
    "  XXXfXhhhXhhhhhhhX",
    "   XffXhhXfXhhhhhXX",
    "   XfXXhhXfXhhhhhhX",
    "   XfffXXsXhhhhhXX",
    "    XfffssXXXXXhX",
    "     XXsXaaaaaaXX",
    "      XXabbbbbbbaX",
    "     XabXbbbbbbanX",
    "     XabbXbbbbbnnX",
    "    XabbnbXXXXXXbX",
    "   XXabbnbbbbbbbbaX",
    "  XhXabbnbbbbbbbbaX",
    " XhhXabbnbbbbbbbbbX",
    " XhhXbbbnbbbwwbbnbX",
    " XhhXbbbnbbwwwwbnbX",
    " XhhXbbbnbbbwwbbnnX",
    " XhXbbbnnbbbbbbbnnX",
    " XhXnnnnnbbbbbbnnnX",
    "XXhhXXXXnnnnnnnnnnX",
    "XhhhhhhhXXXXXXXXXXX",
    "XhhhXXXXhhhhhhhhhX",
    "XXXX    XXXXXXXXX",
  ]);
  sprite(-54, -61, [
    "XXXXXXXXXXXX",
    "XggggggggggX",
    "XglllllllllX",
    " XglllllllllX",
    " XglllwwllllX",
    " XgllwwwwlllX",
    "  XgllwwlllllX",
    "  XglllllllllX",
    "  XglllllllllXXXX",
    "   XXXXXXXXXXXXXX",
  ]);
  sprite(21, -55, [
    " X      X",
    " XoX  XoX",
    " XooooooX",
    "XwooosoooX",
    "XwooosoooX",
    " XwoooooX",
    "  XwwwoX",
    "  XwooooX",
    " XwwoosooX",
    " XwoooossX   XX",
    " XwooosooX  XwoX",
    " XwoooossX  XoX",
    " XwooooooXXXoX",
    " XwwwoooooooX",
    "  XXXXXXXXXX",
  ]);
}
new ResizeObserver(landscape).observe(document.querySelector("#home"));
