/* مربع الأمان — محاكاة اللعبة على ٩ مربعات */
const KIDS = [
  {id:1, name:"طفل ١", color:"var(--t0)"},
  {id:2, name:"طفل ٢", color:"var(--t2)"},
  {id:3, name:"طفل ٣", color:"var(--t3)"},
  {id:4, name:"طفل ٤", color:"var(--t5)"}
];
const ar = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const rand = n => Math.floor(Math.random() * n);
const otherCell = c => { let x; do { x = rand(9); } while (x === c); return x; };

const ground = document.getElementById("ground");
const roundEl = document.getElementById("round");
const statusEl = document.getElementById("status");
const inList = document.getElementById("inList");
const outList = document.getElementById("outList");
const goBtn = document.getElementById("go");
const resetBtn = document.getElementById("reset");

let state;

function start(){
  const cells = [0,1,2,3,4,5,6,7,8].sort(() => Math.random() - .5);
  state = {
    round: 0,
    cig: cells[0],
    kids: KIDS.map((k, i) => ({...k, cell: cells[i + 1], out: false})),
    hit: [],
    winner: null,
    msg: "الأطفال والسيجارة في أماكنهم. دوس «GO» عشان تبدأ."
  };
  render();
}

function go(){
  if (state.winner) return;
  const before = JSON.parse(JSON.stringify(state));
  state.round++;
  const active = state.kids.filter(k => !k.out);
  active.forEach(k => { k.cell = otherCell(k.cell); });
  const stayed = Math.random() < 0.4;
  if (!stayed) state.cig = otherCell(state.cig);
  const hit = active.filter(k => k.cell === state.cig);
  const cigText = stayed ? "السيجارة فضلت مكانها." : "السيجارة اتحركت لمربع تاني.";

  if (hit.length && hit.length === active.length){
    // الكل اتعرض للدخان في نفس الجولة: نعيد الجولة
    const r = state.round;
    state = before;
    state.round = r;
    state.hit = [];
    state.msg = `${cigText} كل اللي فاضلين وقفوا مع السيجارة في نفس الوقت، فهنعيد الجولة دي.`;
    render();
    return;
  }

  hit.forEach(k => { k.out = true; });
  state.hit = hit.map(k => k.id);
  const left = state.kids.filter(k => !k.out);

  if (hit.length){
    const names = hit.map(k => k.name).join(" و");
    state.msg = `${cigText} ${names} وقف في مربع السيجارة واتعرض للدخان، فخرج. نسأله: «كان المفروض تعمل إيه؟» ← «أبعد».`;
  } else {
    state.msg = `${cigText} كل الأطفال فضلوا بعيد عن الدخان. 👏`;
  }
  if (left.length === 1){
    state.winner = left[0].id;
    state.msg += ` ${left[0].name} هو الكسبان، لأنه فضل بعيد عن الدخان لآخر اللعبة!`;
  }
  render();
}

function cigSVG(){
  return `<svg class="cig" viewBox="0 0 64 40" aria-hidden="true">
    <path class="puff" d="M50 14c-4-4 2-8-2-12" />
    <path class="puff p2" d="M56 16c-4-4 2-8-2-12" />
    <rect x="6" y="20" width="44" height="12" rx="3" fill="#fff" stroke="#1C2830" stroke-width="2"/>
    <rect x="6" y="20" width="12" height="12" rx="3" fill="#E9A15A" stroke="#1C2830" stroke-width="2"/>
    <rect x="48" y="20" width="9" height="12" rx="2" fill="#F05A3C" stroke="#1C2830" stroke-width="2"/>
  </svg>`;
}

function kidTag(k){
  return `<span class="kid ${state.hit.includes(k.id) ? "hit" : ""} ${state.winner === k.id ? "win" : ""}" style="--k:${k.color}" title="${k.name}">${ar(k.id)}</span>`;
}

function render(){
  let h = "";
  for (let c = 0; c < 9; c++){
    const isCig = state.cig === c;
    const kidsHere = state.kids.filter(k => k.cell === c && (!k.out || state.hit.includes(k.id)));
    h += `<div class="sq ${isCig ? "smoky" : ""}">${isCig ? cigSVG() : ""}<div class="sq-kids">${kidsHere.map(kidTag).join("")}</div></div>`;
  }
  ground.innerHTML = h;
  roundEl.textContent = ar(state.round);
  statusEl.textContent = state.msg;
  const chip = k => `<span class="kid-chip" style="--k:${k.color}"><span class="kid small">${ar(k.id)}</span>${k.name}</span>`;
  const inK = state.kids.filter(k => !k.out), outK = state.kids.filter(k => k.out);
  inList.innerHTML = inK.map(chip).join("");
  outList.innerHTML = outK.length ? outK.map(chip).join("") : `<span class="muted">لسه محدش خرج</span>`;
  goBtn.disabled = !!state.winner;
}

goBtn.addEventListener("click", go);
resetBtn.addEventListener("click", start);
start();

/* tabs */
const tabs = [...document.querySelectorAll(".step-btn")];
function showTab(t){
  tabs.forEach(x => {
    const on = x === t;
    x.setAttribute("aria-selected", on);
    x.tabIndex = on ? 0 : -1;
    document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => showTab(t));
  t.addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const nt = tabs[(i + (e.key === "ArrowLeft" ? 1 : -1) + tabs.length) % tabs.length];
    showTab(nt); nt.focus();
  });
});
showTab(tabs[0]);
