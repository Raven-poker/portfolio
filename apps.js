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
    title: "セブンブリッジ",
    desc: "定番カードゲーム。CPU対戦＆ルームコードでオンライン対戦",
    icon: "7️⃣",
    iconBg: "rgba(27,67,50,0.5)",
    tag: "Game",
    url: "https://raven-poker.github.io/seven-bridge/",
  },
  {
    title: "数字かぶるな！",
    desc: "数字がかぶったら負け！みんなで遊ぶ心理戦ゲーム",
    icon: "🔢",
    iconBg: "rgba(15,86,110,0.3)",
    tag: "Game",
    url: "https://staircase-game.onrender.com/",
  },
];

const grid = document.getElementById("app-grid");

APPS.forEach(app => {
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
