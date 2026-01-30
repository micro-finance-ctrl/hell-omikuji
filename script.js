const button = document.getElementById("draw");
const resultEl = document.getElementById("result");
const sound = document.getElementById("hellSound");

/* 1日1回 */
const today = new Date().toISOString().slice(0, 10);
const savedDate = localStorage.getItem("hell_date");
const savedResult = localStorage.getItem("hell_result");

/* 地獄文言100個 */
const messages = [
  "今日は何をしても裏目に出ます。",
  "避けた不幸が別の形で来ます。",
  "静かに過ごしてください。手遅れですが。",
  "一番嫌なタイミングで起きます。",
  "今日は記憶に残る一日になります。悪い意味で。",
  "理由はありません。不幸なだけです。",
  "逃げ道はありません。",
  "期待した分だけ失望します。",
  "今日は運がありません。説明もありません。",
  "忘れた頃に効いてきます。",
  "小さなミスが連鎖します。",
  "なぜか今日は噛み合いません。",
  "余計な一言を言います。",
  "思い出したくない過去が蘇ります。",
  "地味に効く一日です。",
  "誰にも気づかれない不運です。",
  "今日は謝る回数が増えます。",
  "無駄に疲れます。",
  "何もしていないのに評価が下がります。",
  "一日が長く感じるでしょう。",
  "嫌な予感はだいたい当たります。",
  "今日は直感を信じないでください。",
  "油断した瞬間にきます。",
  "無難が一番危険です。",
  "特に理由はありません。不安なだけです。",
  "平和に終わるとは限りません。",
  "選ばなかった方が正解だったと後で気づきます。",
  "今日は様子見が正解です。",
  "静かに不安が積もります。",
  "何も起きないのが一番の幸運です。",
  "今はまだ大丈夫です。",
  "安心した瞬間がピークです。",
  "今日は序盤戦です。",
  "調子に乗らなければ被害は抑えられます。",
  "期待しなければ安全です。",
  "悪くはありません。良くもありません。",
  "無事に終わる可能性はあります。",
  "今日は観測者でいてください。",
  "余計なことをしなければ問題ありません。",
  "運は残っています。使い切らなければ。",
  "少しだけ救いがあります。",
  "一瞬いいことがあります。",
  "深追いしなければ大丈夫です。",
  "今日は控えめが正解です。",
  "被害は最小限で済むでしょう。",
  "まだ戻れます。",
  "笑える程度で済みます。",
  "今日は判断を人に任せてください。",
  "慎重なら生き残れます。",
  "運は下り坂にいます。",
  "今日は比較的マシです。",
  "油断しなければ問題ありません。",
  "平穏は続きません。",
  "安心感が一番の敵です。",
  "今日は試されています。",
  "良い流れに見えるだけです。",
  "調子に乗らなければ生き残れます。",
  "今日の判断は後悔しにくいでしょう。",
  "ただし例外は起きます。",
  "静かに過ごしてください。",
  "珍しいですね。",
  "今日は運がいいです。今日だけは。",
  "反動は後日来ます。",
  "信じるかどうかはあなた次第です。",
  "調子に乗らないでください。",
  "この結果を疑ってください。",
  "逆に怖いですね。",
  "スクショするなら今です。",
  "今日を忘れないでください。",
  "選ばれました。理由はありません。",
  "一瞬だけ安心してください。",
  "ここからが本番です。",
  "信じた時点で負けです。",
  "運を使い切りました。",
  "今日は何も起きません。たぶん。",
  "この結果は変更できません。",
  "見なかったことにはできません。",
  "それでも、明日また来ますよね？",
  "今日も世界は厳しいです。"
];

/* 確率 */
function drawHell() {
  const r = Math.random() * 100;
  if (r < 30) return "大凶";
  if (r < 60) return "凶";
  if (r < 75) return "末吉";
  if (r < 85) return "吉";
  if (r < 92) return "小吉";
  if (r < 97) return "中吉";
  if (r < 99) return "大吉";
  return "天国（偽）";
}

/* すでに引いてる */
if (savedDate === today && savedResult) {
  resultEl.textContent = savedResult;
  button.disabled = true;
}

/* クリック */
button.addEventListener("click", () => {
  sound.currentTime = 0;
  sound.volume = 0.6;
  sound.play().catch(() => {});

  document.body.classList.add("shake");
  setTimeout(() => document.body.classList.remove("shake"), 300);

  const fortune = drawHell();
  const msg = messages[Math.floor(Math.random() * messages.length)];
  const finalResult = `${fortune}：${msg}`;

  resultEl.textContent = finalResult;
  localStorage.setItem("hell_date", today);
  localStorage.setItem("hell_result", finalResult);

  button.disabled = true;
});
