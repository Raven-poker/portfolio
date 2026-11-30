const APPS = [
  {
    title: "Poker",
    desc: "オンラインポーカー対戦アプリ",
    icon: "🃏",
    iconBg: "rgba(83,74,183,0.3)",
    tag: "Game",
    url: "https://ravendaniel.onrender.com/#start",
  },
  {
    title: "みんなでダービー",
    desc: "みんなで楽しむ競馬ゲーム",
    icon: "🏇",
    iconBg: "rgba(15,110,86,0.3)",
    tag: "Game",
    url: "https://minnade-derby.onrender.com/",
  },
  {
    title: "Bomb Game",
    desc: "爆弾解除アクションゲーム",
    icon: "💣",
    iconBg: "rgba(163,45,45,0.3)",
    tag: "Game",
    url: "https://raven-poker.github.io/bomb-game/",
  },
  {
    title: "数字かぶるな！",
    desc: "数字がかぶったら負け！みんなで遊ぶ心理戦ゲーム",
    icon: "🔢",
    iconBg: "rgba(15,86,110,0.3)",
    tag: "Game",
    url: "https://staircase-game.onrender.com/",
  },
  {
    title: "バカラ",
    desc: "1卓最大6人で遊ぶオンラインバカラ",
    icon: "🎴",
    iconBg: "rgba(163,45,45,0.3)",
    tag: "Game",
    url: "https://baccarat-ubw8.onrender.com/",
  },
  {
    title: "セブンブリッジ",
    desc: "定番カードゲーム。CPU対戦＆ルームコードでオンライン対戦",
    icon: "7️⃣",
    iconBg: "rgba(27,67,50,0.5)",
    tag: "Game",
    url: "https://raven-poker.github.io/seven-bridge/",
  },
  {
    title: "エンダー！ドラムチャレンジ",
    desc: "静寂の中で叩くドラムタイミングゲーム",
    icon: "🥁",
    iconBg: "rgba(83,74,183,0.3)",
    tag: "Game",
    url: "https://raven-poker.github.io/ender-drum/",
  },
  {
    title: "月夜村 人狼オートGM",
    desc: "進行役いらずの人狼ゲーム（4〜16人）",
    icon: "🐺",
    iconBg: "rgba(83,74,183,0.3)",
    tag: "Party",
    url: "https://jinro-kbil.onrender.com/",
  },
  {
    title: "順位当てゲーム",
    desc: "出題者の価値観を読んで順位を当てる",
    icon: "🏅",
    iconBg: "rgba(15,86,110,0.3)",
    tag: "Party",
    url: "https://rank-guess.onrender.com/",
  },
  {
    title: "Honne BAR",
    desc: "1on1の飲みトークお題と罰ゲーム",
    icon: "🍸",
    iconBg: "rgba(163,45,45,0.3)",
    tag: "Party",
    url: "https://raven-poker.github.io/honne-bar/",
  },
  {
    title: "Daily Spice",
    desc: "昼は成長、夜は宴会。日替わりネタ帳",
    icon: "🌶️",
    iconBg: "rgba(163,45,45,0.3)",
    tag: "Party",
    url: "https://raven-poker.github.io/daily-spice/",
  },
  {
    title: "5人の朝占い",
    desc: "仲間5人のための毎朝の占い",
    icon: "✨",
    iconBg: "rgba(83,74,183,0.3)",
    tag: "Party",
    url: "https://raven-poker.github.io/fortune-5/",
  },
];

const SECTIONS = [
  { tag: "Game", label: "Games" },
  { tag: "Party", label: "Party" },
];

const main = document.getElementById("app-list");

SECTIONS.forEach(section => {
  const heading = document.createElement("p");
  heading.className = "section-label";
  heading.textContent = section.label;

  const grid = document.createElement("div");
  grid.className = "cards";

  APPS.filter(app => app.tag === section.tag).forEach(app => {
    const a = document.createElement("a");
    a.className = "app-card";
    a.href = app.url;
    a.innerHTML = `
      <div class="card-icon" style="background:${app.iconBg}">${app.icon}</div>
      <div class="card-title">${app.title}</div>
      <div class="card-desc">${app.desc}</div>
      <span class="card-tag">${app.tag}</span>
    `;
    grid.appendChild(a);
  });

  main.append(heading, grid);
});
