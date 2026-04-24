const majorArcana = [
  ["愚者", ["开始", "自由", "冒险"], "白玫瑰象征纯真，悬崖提醒风险与未知。"],
  ["魔术师", ["行动", "创造", "资源整合"], "桌上四元素工具象征把想法落地的能力。"],
  ["女祭司", ["直觉", "内在智慧", "观察"], "黑白柱象征二元平衡，卷轴象征隐秘知识。"],
  ["皇后", ["滋养", "丰盛", "接纳"], "麦田与自然象征生命力与情感滋养。"],
  ["皇帝", ["秩序", "责任", "结构"], "石座与铠甲象征稳定边界和执行力。"],
  ["教皇", ["传统", "学习", "规范"], "双柱与祝福手势象征制度与精神指导。"],
  ["恋人", ["关系", "选择", "价值一致"], "天使与两人象征爱与责任并存。"],
  ["战车", ["推进", "自律", "目标"], "黑白战兽象征冲突力量需要被驾驭。"],
  ["力量", ["勇气", "温柔掌控", "信任"], "女性与狮子象征以柔克刚。"],
  ["隐者", ["沉淀", "反思", "寻道"], "灯与山峰象征独处中的智慧照亮。"],
  ["命运之轮", ["转机", "循环", "时机"], "轮盘与符号象征阶段变化和因果流动。"],
  ["正义", ["平衡", "公平", "清晰判断"], "天平与宝剑象征理性与责任。"],
  ["倒吊人", ["换位思考", "停顿", "新视角"], "倒立姿态象征主动暂停与觉察。"],
  ["死神", ["结束", "重生", "蜕变"], "白马与旗帜象征旧周期结束、新周期开启。"],
  ["节制", ["整合", "调和", "节奏"], "水在杯间流动象征能量调配。"],
  ["恶魔", ["欲望", "束缚", "现实牵引"], "锁链象征依附与成瘾模式。"],
  ["高塔", ["突变", "真相揭示", "重建"], "闪电击塔象征旧结构被打破。"],
  ["星星", ["希望", "疗愈", "信任未来"], "星空与流水象征修复与指引。"],
  ["月亮", ["潜意识", "情绪波动", "不确定"], "犬狼与月相象征本能与幻象。"],
  ["太阳", ["明确", "活力", "成功"], "太阳与孩童象征坦诚和生命力。"],
  ["审判", ["觉醒", "回应召唤", "复盘"], "号角象征关键决定的到来。"],
  ["世界", ["完成", "整合", "闭环"], "花环象征阶段圆满与跨越。"]
];

const suits = [
  { name: "权杖", element: "火", theme: "行动与创造", keywords: ["行动", "热情", "执行"] },
  { name: "宝剑", element: "风", theme: "思考与沟通", keywords: ["思考", "表达", "判断"] },
  { name: "圣杯", element: "水", theme: "情感与关系", keywords: ["情感", "关系", "共鸣"] },
  { name: "星币", element: "土", theme: "现实与资源", keywords: ["现实", "资源", "稳定"] }
];

const pips = [
  ["王牌", "开端", ["启动", "机会"], "能量刚启动，适合先行动后校准。", "动力不足或方向分散，需收拢焦点。"],
  ["二", "平衡", ["协调", "配合"], "处于平衡与磨合阶段，重在双向协商。", "拉扯加重，优先厘清优先级。"],
  ["三", "扩展", ["协作", "成长"], "资源外扩，适合联动与拓展。", "扩展过快或配合失序，需回到基础。"],
  ["四", "稳定", ["结构", "边界"], "有稳定基础，适合巩固成果。", "停滞或防御过强，需要适度调整。"],
  ["五", "变化", ["冲突", "重排"], "变化正在发生，是重塑策略的窗口。", "内耗增加，避免情绪化决策。"],
  ["六", "调整", ["修复", "回流"], "进入修复与回报阶段，适合复盘。", "期待落空或分配失衡，需再沟通。"],
  ["七", "评估", ["坚持", "检验"], "需要策略性坚持，测试真实价值。", "怀疑与焦虑上升，重建信心与方法。"],
  ["八", "推进", ["专注", "加速"], "执行加速，专注一条主线最有效。", "节奏失控或过载，先稳住再推进。"],
  ["九", "成熟", ["收获", "独立"], "能力逐渐成熟，可享受阶段成果。", "压力显化，注意疲劳与边界。"],
  ["十", "完成", ["终局", "交接"], "一个阶段接近完成，可准备升级。", "负担过重或循环僵化，需放下包袱。"]
];

const courtTemplates = [
  ["侍从", ["学习", "信息", "新机会"], "代表新鲜视角、消息与学习状态。", "意味着心态封闭或执行不稳，需回归基础。"],
  ["骑士", ["推进", "执行", "冲劲"], "代表行动力强，适合推进关键事项。", "代表急躁或过冲，容易忽略细节与关系。"],
  ["皇后", ["滋养", "感受", "连接"], "代表感受力与照顾力，重在协同与关怀。", "代表情绪消耗或边界松动，先照顾自己。"],
  ["国王", ["掌控", "决策", "责任"], "代表成熟决策与统筹，强调结构和承担。", "代表控制过度或固执，需增加弹性。"]
];

const riderWaiteBase = "https://raw.githubusercontent.com/searge/tarot/master/assets/img/big";
const suitToImagePrefix = {
  权杖: "wands",
  宝剑: "swords",
  圣杯: "cups",
  星币: "pents"
};
const courtToNumber = {
  侍从: 11,
  骑士: 12,
  皇后: 13,
  国王: 14
};

const spreadConfigs = {
  "one-card": {
    name: "单张牌（每日指引）",
    positions: ["核心信息"]
  },
  "three-card": {
    name: "三张牌（过去 / 现在 / 未来）",
    positions: ["过去", "现在", "未来"]
  },
  "situation-action-outcome": {
    name: "状况 / 建议 / 结果",
    positions: ["当前状况", "行动建议", "可能结果"]
  },
  "self-work": {
    name: "自我成长三角",
    positions: ["你的优势", "你的挑战", "近期功课"]
  },
  "cross-four": {
    name: "四张十字（现状 / 阻碍 / 建议 / 结果）",
    positions: ["现状", "阻碍", "建议", "结果"]
  },
  "five-core": {
    name: "五张核心（现状 / 过去影响 / 未来趋势 / 建议 / 结果）",
    positions: ["现状", "过去影响", "未来趋势", "建议", "结果"]
  },
  "relationship-five": {
    name: "关系五张（你 / 对方 / 关系现状 / 关键问题 / 发展）",
    positions: ["你", "对方", "关系现状", "关键问题", "后续发展"]
  },
  "celtic-cross": {
    name: "凯尔特十字（常见完整版）",
    positions: [
      "现状",
      "当前挑战",
      "潜意识基础",
      "近期过去",
      "显意识目标",
      "近期未来",
      "你的状态",
      "外部环境",
      "希望与恐惧",
      "最终趋势"
    ]
  }
};

function pad2(num) {
  return String(num).padStart(2, "0");
}

function makeUprightText(name, baseText, suitName = "") {
  const prefix = suitName ? `${suitName}能量在正位时，` : "这张牌在正位时，";
  return `${prefix}${baseText}同时在${name}位置上，建议你把重心放在可持续的行动与清晰表达。`;
}

function makeReversedText(name, baseText, suitName = "") {
  const prefix = suitName ? `${suitName}能量在逆位时，` : "这张牌在逆位时，";
  return `${prefix}${baseText}在${name}位置出现逆位，通常提示你先处理内在阻力，再推进外在结果。`;
}

const majorCards = majorArcana.map(([name, keywords, symbolism], index) => ({
  id: `M-${index + 1}`,
  name,
  category: "大阿尔卡那",
  imageUrl: `${riderWaiteBase}/maj${pad2(index)}.jpg`,
  element: "原型课题 / 精神成长",
  suit: "",
  keywords,
  symbolism,
  upright: makeUprightText(name, `强调${keywords.join("、")}。`, ""),
  reversed: makeReversedText(name, `可能表现为${keywords.join("、")}的失衡或延迟。`, "")
}));

const minorCards = [];
const courtCards = [];

suits.forEach((suit) => {
  pips.forEach(([rank, phase, extraKeywords, uprightBase, reversedBase], index) => {
    minorCards.push({
      id: `m-${suit.name}-${index + 1}`,
      name: `${suit.name}${rank}`,
      category: "小阿尔卡那",
      suit: suit.name,
      element: `${suit.element}元素：${suit.theme}`,
      keywords: [...suit.keywords, ...extraKeywords],
      symbolism: `${suit.name}象征${suit.theme}，数字阶段“${phase}”提示当前处于该主题的发展节点。`,
      imageUrl: `${riderWaiteBase}/${suitToImagePrefix[suit.name]}${pad2(index + 1)}.jpg`,
      upright: makeUprightText(`${suit.name}${rank}`, uprightBase, suit.name),
      reversed: makeReversedText(`${suit.name}${rank}`, reversedBase, suit.name)
    });
  });

  courtTemplates.forEach(([title, extraKeywords, uprightBase, reversedBase]) => {
    courtCards.push({
      id: `c-${suit.name}-${title}`,
      name: `${suit.name}${title}`,
      category: "宫廷牌",
      suit: suit.name,
      element: `${suit.element}元素人格：${suit.theme}`,
      keywords: [...suit.keywords, ...extraKeywords],
      symbolism: `${suit.name}${title}通常代表一种人设、处事风格，或你需要采用的沟通姿态。`,
      imageUrl: `${riderWaiteBase}/${suitToImagePrefix[suit.name]}${pad2(courtToNumber[title])}.jpg`,
      upright: makeUprightText(`${suit.name}${title}`, uprightBase, suit.name),
      reversed: makeReversedText(`${suit.name}${title}`, reversedBase, suit.name)
    });
  });
});

const allCards = [...majorCards, ...minorCards, ...courtCards];
const categoryMap = {
  major: majorCards,
  minor: minorCards,
  court: courtCards
};

const cardList = document.getElementById("cardList");
const cardListHint = document.getElementById("cardListHint");
const homePanel = document.getElementById("homePanel");
const backMenuBtn = document.getElementById("backMenuBtn");
const toggleLearnBtn = document.getElementById("toggleLearnBtn");
const learnPanel = document.getElementById("learnPanel");
const learnArea = document.getElementById("learnArea");
const toggleGuideBtn = document.getElementById("toggleGuideBtn");
const guidePanel = document.getElementById("guidePanel");
const guideArea = document.getElementById("guideArea");
const guideSearchInput = document.getElementById("guideSearchInput");
const guideQuestionList = document.getElementById("guideQuestionList");
const dailyDrawBtn = document.getElementById("dailyDrawBtn");
const dailyCardResult = document.getElementById("dailyCardResult");
const categoryTabs = document.getElementById("categoryTabs");
const minorSuitTabs = document.getElementById("minorSuitTabs");
const openSpreadBtn = document.getElementById("openSpreadBtn");
const answerPanel = document.getElementById("answerPanel");
const spreadArea = document.getElementById("spreadArea");
const toggleSpreadListBtn = document.getElementById("toggleSpreadListBtn");
const selectedSpreadText = document.getElementById("selectedSpreadText");
const spreadOptionList = document.getElementById("spreadOptionList");
const toggleSpiritListBtn = document.getElementById("toggleSpiritListBtn");
const jumpSpiritGuideBtn = document.getElementById("jumpSpiritGuideBtn");
const selectedSpiritText = document.getElementById("selectedSpiritText");
const spiritSearchInput = document.getElementById("spiritSearchInput");
const spiritOptionItems = document.getElementById("spiritOptionItems");
const spiritOptionList = document.getElementById("spiritOptionList");
const spiritManualArea = document.getElementById("spiritManualArea");
const questionInput = document.getElementById("questionInput");
const drawBtn = document.getElementById("drawBtn");
const manualCardSelectionArea = document.getElementById("manualCardSelectionArea");
const spreadBoard = document.getElementById("spreadBoard");
const manualAnalyzeBtn = document.getElementById("manualAnalyzeBtn");
const manualRunBtn = document.getElementById("manualRunBtn");
const spreadResult = document.getElementById("spreadResult");
const analysisResult = document.getElementById("analysisResult");
const pickerDialog = document.getElementById("pickerDialog");
const pickerPositionLabel = document.getElementById("pickerPositionLabel");
const pickerCategoryTabs = document.getElementById("pickerCategoryTabs");
const pickerSuitTabs = document.getElementById("pickerSuitTabs");
const pickerSearchInput = document.getElementById("pickerSearchInput");
const pickerCardList = document.getElementById("pickerCardList");
const closePickerBtn = document.getElementById("closePickerBtn");

const cardDialog = document.getElementById("cardDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogImageWrap = document.getElementById("dialogImageWrap");
const dialogCategory = document.getElementById("dialogCategory");
const dialogElement = document.getElementById("dialogElement");
const dialogKeywords = document.getElementById("dialogKeywords");
const dialogSymbolism = document.getElementById("dialogSymbolism");
const dialogFigure = document.getElementById("dialogFigure");
const dialogPosture = document.getElementById("dialogPosture");
const dialogNude = document.getElementById("dialogNude");
const dialogUpright = document.getElementById("dialogUpright");
const dialogReversed = document.getElementById("dialogReversed");
const closeDialogBtn = document.getElementById("closeDialogBtn");
const spiritPetBtn = document.getElementById("spiritPetBtn");
const petPlayground = document.getElementById("petPlayground");
const petActionMenu = document.getElementById("petActionMenu");
const petPickerDialog = document.getElementById("petPickerDialog");
const petOptionList = document.getElementById("petOptionList");
const savePetSelectionBtn = document.getElementById("savePetSelectionBtn");
const closePetPickerBtn = document.getElementById("closePetPickerBtn");

let manualSelections = [];
let activeManualIndex = -1;
let activeCategory = "";
let activeMinorSuit = "权杖";
let activePickerCategory = "major";
let activePickerSuit = "圣杯";
let selectedSpreadKey = "one-card";
let selectedSpiritId = "M-1";
let isSpreadListOpen = false;
let isSpiritListOpen = false;
let selectedGuideQuestionId = "";
let isManualModeOpen = false;
let isRandomModeOpen = false;
let selectedPetIds = [];
let petActors = [];
let activePetActorId = "";
let petTicker = 0;
const PET_WIDTH = 300;
const PET_HEIGHT = 220;

const petCatalog = [
  {
    id: "cat",
    name: "笆悦",
    kind: "cat"
  },
  {
    id: "mouse-black",
    name: "鼠标",
    kind: "mouse"
  },
  {
    id: "mouse-red",
    name: "键盘",
    kind: "mouse"
  },
  {
    id: "parrot",
    name: "小葵",
    kind: "parrot"
  },
  {
    id: "dog",
    name: "闹闹",
    kind: "dog"
  },
  {
    id: "octopus",
    name: "塔子",
    kind: "octopus"
  }
];

const guideFaqs = [
  {
    id: "shuffle",
    q: "如何洗牌最有效？",
    a: "先用30秒稳定呼吸，再把问题在心里说清楚。洗牌动作没有唯一标准，关键是专注。新手可用“过手洗牌+切牌一次”作为固定流程，能减少杂念干扰。"
  },
  {
    id: "open-deck",
    q: "如何开牌？",
    a: "开牌建议做三步：逐张翻看熟悉牌面、设定合作意图、抽一张“合作建议牌”。记录第一印象，后续反复验证，会形成你和这副牌的沟通语言。"
  },
  {
    id: "spirit",
    q: "怎么得知牌灵？",
    a: "常见做法是从22张大阿尔卡那抽1张作为牌灵主题。本软件支持直接选择。牌灵不是绝对性格，更像你当前阶段使用这副牌时的“主旋律”。"
  },
  {
    id: "connect",
    q: "如何和牌建立连接？",
    a: "固定一个占卜闭环：明确问题-选阵-解读-复盘。每天单张练习并写下现实应验点，2-3周后你会明显提升读牌速度和准确感。"
  },
  {
    id: "reversed",
    q: "逆位是不是一定不好？",
    a: "不是。逆位更多是“阻滞、延迟、内在冲突、能量方向改变”的提示。它提醒你先处理卡点，再推进结果。逆位是修正信号，不是判刑。"
  },
  {
    id: "question",
    q: "如何提问才更准？",
    a: "把问题从“会不会”改成“我该怎么做”。例如“我和TA会复合吗”可改成“我该如何行动，提升关系修复概率”。问题越具体，牌面建议越可执行。"
  },
  {
    id: "repeat",
    q: "同一个问题可以连续占吗？",
    a: "不建议高频重复问同一件事。建议执行一次解读后的行动，再隔3-7天复盘。如果情绪很乱，先暂停占卜，避免“追问”造成信息噪音。"
  },
  {
    id: "spread-pick",
    q: "新手怎么选牌阵？",
    a: "刚入门优先选单张、三张、状况/建议/结果。问题复杂时用五张或凯尔特十字。原则：问题越复杂，牌阵可增加，但不要超出你的解读能力。"
  },
  {
    id: "timing",
    q: "多久做一次占卜比较好？",
    a: "日常练习可每天1张；针对重大问题建议每周1次深度牌阵并做复盘。占卜频率应服务行动，而不是替代行动。"
  },
  {
    id: "record",
    q: "为什么要做占卜记录？",
    a: "记录能帮助你验证牌义与现实关系，减少主观误读。建议记录问题、牌阵、每张牌关键词、行动计划、后续结果，这会快速提升稳定度。"
  }
];

function getCardMark(card) {
  if (card.category === "大阿尔卡那") {
    return "大";
  }
  if (card.category === "宫廷牌") {
    return "宫";
  }
  return "小";
}

function cardThumbHtml(card, isReversed = false) {
  if (card.imageUrl) {
    return `<span class="card-thumb"><img class="card-thumb-img${isReversed ? " reversed" : ""}" src="${card.imageUrl}" alt="${card.name}" loading="lazy" /></span>`;
  }
  return `<span class="card-thumb">${getCardMark(card)}</span>`;
}

function clampPetPosition(actor) {
  const maxX = Math.max(0, window.innerWidth - PET_WIDTH);
  const maxY = Math.max(0, window.innerHeight - PET_HEIGHT);
  actor.x = Math.min(maxX, Math.max(0, actor.x));
  actor.y = Math.min(maxY, Math.max(0, actor.y));
}

function paintPet(actor) {
  actor.el.style.left = `${actor.x}px`;
  actor.el.style.top = `${actor.y}px`;
}

function closePetActionMenu() {
  activePetActorId = "";
  petActionMenu.classList.add("hidden");
}

function openPetActionMenu(actor, x, y) {
  activePetActorId = actor.id;
  petActionMenu.classList.remove("hidden");
  const menuWidth = petActionMenu.offsetWidth || 280;
  const menuHeight = petActionMenu.offsetHeight || 60;
  const left = Math.max(8, Math.min(window.innerWidth - menuWidth - 8, x + 8));
  const top = Math.max(8, Math.min(window.innerHeight - menuHeight - 8, y - 10));
  petActionMenu.style.left = `${left}px`;
  petActionMenu.style.top = `${top}px`;
}

function clearPetActionState(actor) {
  actor.action = "";
  actor.actionUntil = Number.POSITIVE_INFINITY;
  actor.el.dataset.action = "";
  const stateNode = actor.el.querySelector(".pet-state");
  if (stateNode) stateNode.textContent = "";
}

function setPetAction(actor, action) {
  const stateMap = {
    walk: "散步中🚶",
    bath: "洗澡中🛁",
    eat: "吃饭中🍖",
    sleep: "睡觉中💤",
    idle: "待机中✨"
  };
  if (action === "walk") {
    clearPetActionState(actor);
    const stateNode = actor.el.querySelector(".pet-state");
    if (stateNode) stateNode.textContent = stateMap.walk;
    return;
  }
  actor.action = action;
  actor.actionUntil = Number.POSITIVE_INFINITY;
  actor.el.dataset.action = action;
  const stateNode = actor.el.querySelector(".pet-state");
  if (stateNode) stateNode.textContent = stateMap[action] || "";
}

function removePetActor(actor) {
  petActors = petActors.filter((item) => item.id !== actor.id);
  selectedPetIds = selectedPetIds.filter((id) => id !== actor.petId);
  persistPetSelection();
  actor.el.remove();
  closePetActionMenu();
}

function attachPetEvents(actor) {
  const drag = {
    pointerId: -1,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false
  };

  actor.el.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    drag.pointerId = event.pointerId;
    drag.startX = event.clientX;
    drag.startY = event.clientY;
    drag.originX = actor.x;
    drag.originY = actor.y;
    drag.moved = false;
    actor.dragging = true;
    actor.el.classList.add("dragging");
    closePetActionMenu();
    actor.el.setPointerCapture(event.pointerId);
  });

  actor.el.addEventListener("pointermove", (event) => {
    if (!actor.dragging || event.pointerId !== drag.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    actor.x = drag.originX + dx;
    actor.y = drag.originY + dy;
    clampPetPosition(actor);
    paintPet(actor);
  });

  actor.el.addEventListener("pointerup", (event) => {
    if (event.pointerId !== drag.pointerId) return;
    actor.dragging = false;
    actor.el.classList.remove("dragging");
    actor.el.releasePointerCapture(event.pointerId);
    if (!drag.moved) {
      openPetActionMenu(actor, event.clientX, event.clientY);
    }
  });

  actor.el.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });
}

function makePetActor(petId) {
  const pet = petCatalog.find((item) => item.id === petId);
  if (!pet) return null;
  const el = document.createElement("div");
  el.className = "pet-sprite";
  el.dataset.petKind = pet.id;
  el.innerHTML = `
    <div class="run-cat">
      <span class="cat-tail"></span>
      <span class="cat-body"></span>
      <span class="cat-spot spot-body-1"></span>
      <span class="cat-spot spot-body-2"></span>
      <span class="cat-head"></span>
      <span class="cat-spot spot-head-1"></span>
      <span class="cat-ear ear-left"></span>
      <span class="cat-ear ear-right"></span>
      <span class="cat-eye eye-left"></span>
      <span class="cat-eye eye-right"></span>
      <span class="cat-nose"></span>
      <span class="cat-mouth"></span>
      <span class="cat-whisker whisker-left"></span>
      <span class="cat-whisker whisker-right"></span>
      <span class="cat-leg leg-front"></span>
      <span class="cat-leg leg-back"></span>
      <span class="cat-tentacle tentacle-1"></span>
      <span class="cat-tentacle tentacle-2"></span>
      <span class="cat-tentacle tentacle-3"></span>
      <span class="cat-tentacle tentacle-4"></span>
      <span class="cat-tub"></span>
      <span class="cat-bowl"></span>
      <span class="cat-bubble bubble-1"></span>
      <span class="cat-bubble bubble-2"></span>
      <span class="cat-bubble bubble-3"></span>
      <span class="cat-zzz">Zzz</span>
    </div>
    <span class="pet-state"></span>
  `;
  const speedBase = 12 + Math.random() * 14;
  const actor = {
    id: `pet-${pet.id}-${Math.random().toString(36).slice(2, 8)}`,
    petId: pet.id,
    el,
    x: Math.random() * Math.max(20, window.innerWidth - PET_WIDTH - 20),
    y: Math.random() * Math.max(20, window.innerHeight - PET_HEIGHT - 90) + 80,
    vx: (Math.random() > 0.5 ? 1 : -1) * speedBase,
    vy: (Math.random() > 0.5 ? 1 : -1) * speedBase,
    dragging: false,
    action: "",
    actionUntil: 0
  };
  clampPetPosition(actor);
  paintPet(actor);
  attachPetEvents(actor);
  return actor;
}

function respawnPets() {
  petPlayground.innerHTML = "";
  petActors = selectedPetIds
    .map((id) => makePetActor(id))
    .filter(Boolean);
  petActors.forEach((actor) => petPlayground.appendChild(actor.el));
}

function tickPets(lastTs, ts) {
  const dt = Math.min(0.05, (ts - lastTs) / 1000);
  const maxX = Math.max(0, window.innerWidth - PET_WIDTH);
  const maxY = Math.max(0, window.innerHeight - PET_HEIGHT);
  petActors.forEach((actor) => {
    const inAction = actor.action && actor.action !== "walk";
    if (!actor.dragging && !inAction) {
      actor.x += actor.vx * dt;
      actor.y += actor.vy * dt;
      if (actor.x <= 0 || actor.x >= maxX) actor.vx *= -1;
      if (actor.y <= 0 || actor.y >= maxY) actor.vy *= -1;
      clampPetPosition(actor);
      paintPet(actor);
    }
  });
}

function startPetTicker() {
  if (petTicker) return;
  let last = performance.now();
  const frame = (ts) => {
    tickPets(last, ts);
    last = ts;
    petTicker = requestAnimationFrame(frame);
  };
  petTicker = requestAnimationFrame(frame);
}

function renderPetOptions() {
  petOptionList.innerHTML = "";
  petCatalog.forEach((pet) => {
    const node = document.createElement("button");
    node.type = "button";
    node.className = `pet-option-btn${selectedPetIds.includes(pet.id) ? " active" : ""}`;
    let optionClass = "opt-kind-cat";
    if (pet.id === "mouse-red") optionClass = "opt-kind-mouse opt-kind-mouse-red";
    if (pet.id === "mouse-black") optionClass = "opt-kind-mouse opt-kind-mouse-black";
    if (pet.id === "parrot") optionClass = "opt-kind-parrot";
    if (pet.id === "dog") optionClass = "opt-kind-dog";
    if (pet.id === "octopus") optionClass = "opt-kind-octopus";
    node.innerHTML = `
      <span class="pet-option-cathead ${optionClass}">
        <span class="opt-ear opt-ear-left"></span>
        <span class="opt-ear opt-ear-right"></span>
        <span class="opt-tentacle opt-tentacle-1"></span>
        <span class="opt-tentacle opt-tentacle-2"></span>
        <span class="opt-tentacle opt-tentacle-3"></span>
        <span class="opt-head-patch patch-1"></span>
        <span class="opt-head-patch patch-2"></span>
        <span class="opt-eye opt-eye-left"></span>
        <span class="opt-eye opt-eye-right"></span>
        <span class="opt-nose"></span>
        <span class="opt-mouth"></span>
        <span class="opt-whisker opt-whisker-left"></span>
        <span class="opt-whisker opt-whisker-right"></span>
      </span>
      <span>${pet.name}</span>
    `;
    node.addEventListener("click", () => {
      if (selectedPetIds.includes(pet.id)) {
        selectedPetIds = selectedPetIds.filter((id) => id !== pet.id);
      } else {
        selectedPetIds = [pet.id];
      }
      renderPetOptions();
    });
    petOptionList.appendChild(node);
  });
}

function persistPetSelection() {
  localStorage.setItem("tarot-spirit-pets-v1", JSON.stringify(selectedPetIds));
}

function loadPetSelection() {
  try {
    const raw = localStorage.getItem("tarot-spirit-pets-v1");
    if (!raw) return;
    const list = JSON.parse(raw);
    if (Array.isArray(list)) {
      selectedPetIds = list.filter((id) => petCatalog.some((pet) => pet.id === id)).slice(0, 3);
    }
  } catch (error) {
    selectedPetIds = [];
  }
}

function renderCategory(categoryKey) {
  cardListHint.classList.add("hidden");
  let cards = categoryMap[categoryKey] || [];
  if (categoryKey === "minor") {
    cards = cards.filter((card) => card.suit === activeMinorSuit);
  }

  cardList.innerHTML = "";
  cards.forEach((card) => {
    const node = document.createElement("button");
    node.className = "card-item";
    node.type = "button";
    node.innerHTML = `
      <div class="card-title-row">
        ${cardThumbHtml(card)}
        <div class="card-name">${card.name}</div>
      </div>
    `;
    node.addEventListener("click", () => openCardDialog(card));
    cardList.appendChild(node);
  });
}

function openCardDialog(card) {
  const detail = getCardDetailNarrative(card);
  dialogTitle.textContent = card.name;
  dialogImageWrap.innerHTML = card.imageUrl
    ? `<img class="dialog-image" src="${card.imageUrl}" alt="${card.name}" />`
    : "";
  dialogCategory.textContent = card.category;
  dialogElement.textContent = card.element;
  dialogKeywords.textContent = card.keywords.join(" / ");
  dialogSymbolism.textContent = getCardSymbolism(card);
  dialogFigure.textContent = detail.figure;
  dialogPosture.textContent = detail.posture;
  dialogNude.textContent = detail.nude;
  dialogUpright.textContent = card.upright;
  dialogReversed.textContent = card.reversed;
  cardDialog.showModal();
}

function getCourtCardVisualMeta(card) {
  const suitSymbolMap = {
    权杖: "权杖代表意志、野心和行动力，背景多偏开阔，强调外放推进。",
    圣杯: "圣杯代表情感、关系和共鸣，水域与杯器意象强调感受与连接。",
    宝剑: "宝剑代表思维、判断和沟通边界，天空与风象背景强调理性切分。",
    星币: "星币代表资源、工作和现实经营，地面与城堡意象强调稳定落地。"
  };
  const title = card.name.match(/(侍从|骑士|皇后|国王)$/)?.[1] || "";
  const roleMap = {
    侍从: {
      figure: "侍从像“信号接收者”，常代表新消息、新机会或新学习任务。",
      posture: "侍从多为站立观察姿态，表示先收集信息再行动。",
      nude: "侍从服饰偏轻，象征身份仍在成长中，重点是好奇与可塑性。"
    },
    骑士: {
      figure: "骑士像“执行推进者”，代表把想法带入行动现场的人。",
      posture: "骑士多呈移动或冲锋姿态，表示节奏快、结果导向明显。",
      nude: "骑士盔甲强调职责与任务优先，提醒速度之外也要有边界。"
    },
    皇后: {
      figure: "皇后像“整合照料者”，代表稳定供给、关系润滑和长期经营。",
      posture: "皇后多为稳坐姿态，表示以耐心、包容和持续投入达成影响力。",
      nude: "皇后服饰完整且层次丰富，象征成熟角色感与情感承载力。"
    },
    国王: {
      figure: "国王像“定盘决策者”，代表规则制定、资源分配与责任承担。",
      posture: "国王坐姿端正、持物明确，表示你要在复杂局面中定标准。",
      nude: "国王服饰与王座共同象征权威身份，重点是稳态掌控而非冲动。"
    }
  };
  const base = roleMap[title] || roleMap.侍从;
  return {
    symbolism: `${card.name}中，${suitSymbolMap[card.suit] || "该花色强调其核心主题。"}宫廷人物与王座/坐骑构成“角色化行动”画面，提示你本次课题关键在“以什么身份处理问题”。`,
    figure: `${base.figure}在${card.suit}花色下，这个角色更强调“${card.keywords.slice(0, 2).join("、")}”的处事方式。`,
    posture: `${base.posture}在${card.suit}语境里，这个动作更像把${card.suit}主题具体执行出来。`,
    nude: `${base.nude}本牌几乎不靠裸露表达，重点在服饰等级、配色与持物所体现的社会角色。`
  };
}

function getMinorCardVisualMeta(card) {
  const rank = card.name.replace(card.suit, "");
  const suitMap = {
    权杖: {
      symbolism: {
        王牌: "云手递出新生权杖并抽芽，表示行动火花已点燃，机会刚进入现实层。",
        二: "人物持杖远望并握地球，象征在扩张前先做版图与方向选择。",
        三: "高处眺望船只远行，表示已投出的行动开始进入外部回馈阶段。",
        四: "花环拱门与庆祝人群，象征阶段成果、归属感与关系稳定。",
        五: "多人持杖交错碰撞，表示竞争、磨合与资源重排同时发生。",
        六: "骑手持胜利花环归来，象征被看见、被认可和阶段性胜出。",
        七: "人物站高地单独防守，表示你正在捍卫成果与立场边界。",
        八: "八根权杖高速飞行，象征消息迅速落地、节奏突然加快。",
        九: "受伤者仍守在权杖前，表示疲惫中坚持与防御升级。",
        十: "人物背负十杖前行，象征责任堆叠与任务过载的末段冲刺。"
      },
      posture: {
        王牌: "画面动作很少，重点是“接住机会”的瞬间，先启动再优化。",
        二: "站位高、视线远，动作偏评估，提醒先定战略再投入。",
        三: "身体朝外海，姿态是等待回流，说明计划已进入验证期。",
        四: "动作舒展而放松，强调庆祝与巩固，而非继续硬冲。",
        五: "动作杂乱且互相牵制，提示当前推进方式需要重排规则。",
        六: "骑行前进带有稳定节奏，代表“可持续推进”而非短跑爆发。",
        七: "高低位对峙明显，动作是防守中的主动应对。",
        八: "几乎无人物但动势极强，指向外部事件推动你快速决策。",
        九: "姿态紧绷且守卫意味强，提醒你补体力与心理边界。",
        十: "重心前倾且负重，说明先做减负，才能真正完成交接。"
      },
      nude: {
        王牌: "权杖王牌服饰线索少，主符号是新生枝杖，强调“行动种子”。",
        二: "长袍与城墙并置，象征从舒适边界走向更大舞台的准备。",
        三: "人物服饰稳重，代表行动从冲动转向长期布局。",
        四: "庆典服装与花环同频，象征关系认可与阶段归位。",
        五: "服饰多样显示立场不一，冲突本质是方法与权力分配。",
        六: "披风与花环强化“胜利者身份”，提醒谦逊维护成果。",
        七: "防御姿态配实用服饰，强调守成果比争面子更重要。",
        八: "本牌服饰弱化，核心在速度符号，表示时间窗口很短。",
        九: "头部包扎与防备服饰表明旧伤未愈，先保护再扩张。",
        十: "厚重负担压过服饰表达，提示你需要卸下非必要责任。"
      }
    },
    宝剑: {
      symbolism: {
        王牌: "云中之手托起宝剑与王冠，象征真相显现与决断时刻。",
        二: "蒙眼者交叉持剑坐海边，表示在未知中维持脆弱平衡。",
        三: "心脏被三剑贯穿，直接指向伤痛、失望与认知切割。",
        四: "骑士躺卧石棺，三剑悬墙一剑在下，象征暂停与精神修复。",
        五: "人物收集宝剑、他人离场，表示赢了局面却可能失去关系。",
        六: "小船载人渡水，六剑立船头，象征从动荡转向过渡修复。",
        七: "人物偷取宝剑回望，表示策略、规避或信息不透明。",
        八: "蒙眼被缚者立于剑阵，象征心理限制大于真实限制。",
        九: "夜坐床头抱头，九剑悬空，表示焦虑、愧疚与脑内循环。",
        十: "人物伏地十剑贯背，象征旧循环彻底结束后的重启。"
      },
      posture: {
        王牌: "剑直指上方，动作干脆，意味着先立判断标准再行动。",
        二: "交叉防守姿态说明你在回避决定，需补充事实信息。",
        三: "画面无行动缓冲，提示先承认痛点，再谈修复。",
        四: "静止躺卧是主动停机，当前任务是休整而非硬扛。",
        五: "胜者回望、败者离开，动作关系提醒你评估“赢法成本”。",
        六: "船身平稳前行，动作是“离开旧场域”，不是立刻反攻。",
        七: "踮脚回望的移动姿态，表示问题在策略透明度与信任。",
        八: "站姿受限但脚边有空位，动作提示先松绑内在恐惧。",
        九: "蜷缩姿态对应精神过载，行动建议是暂停自责循环。",
        十: "倒地姿态是终止信号，先收尾旧事再规划下一轮。"
      },
      nude: {
        王牌: "王冠与桂冠替代服饰成为主符号，强调观念胜过外在身份。",
        二: "蒙眼与束带构成“信息遮蔽”符号，服饰用于强化防御状态。",
        三: "心脏主体化，服饰退场，表示情绪创伤被直接呈现。",
        四: "盔甲雕像与祈祷手势强调恢复秩序而非对外表达。",
        五: "服饰差异映射权力位移，提醒处理胜负后的关系修复。",
        六: "披风遮护乘客，代表迁移期需要安全感与情绪容器。",
        七: "轻装潜行显示策略性动作，问题在边界而非能力。",
        八: "束缚物和蒙眼是核心“伪限制”，服饰强调受困叙事。",
        九: "睡衣场景强化私人焦虑，说明问题多在内心空间。",
        十: "本牌重点在终局符号，服饰意义次要，核心是放下旧剧本。"
      }
    },
    圣杯: {
      symbolism: {
        王牌: "圣手托杯、水流溢出并见白鸽，象征情感开端与心门开启。",
        二: "两人举杯对望，上方圣杖符号，象征关系互认与承诺对接。",
        三: "三位女性举杯共庆，表示支持网络、合作喜悦与共享成果。",
        四: "人物坐树下拒看新杯，象征情绪倦怠或错过新感受。",
        五: "黑袍者注视洒落圣杯，提示先处理失落再看仍在的资源。",
        六: "孩童递杯与花朵，象征温柔回忆、善意回流与关系修复。",
        七: "人物面对云上七杯幻象，表示选择多但真实价值待辨。",
        八: "人物转身离开八杯，象征主动离场以寻找更深意义。",
        九: "人物端坐杯阵前，象征满足、愿望达成与情绪富足。",
        十: "家人与彩虹十杯同框，象征长期关系幸福与归属完整。"
      },
      posture: {
        王牌: "水流向下的动态是“情绪开始流动”，建议接纳真实感受。",
        二: "互相举杯的对等姿态，提示关系要靠双向表达维持。",
        三: "圆形庆祝动作强调联结，适合借助团队和朋友资源。",
        四: "闭合坐姿显示内在封闭，先恢复情绪活力再谈选择。",
        五: "低头驻足说明还在哀悼阶段，行动节奏宜慢不宜催。",
        六: "递杯动作温和，代表修复靠细小善意持续累积。",
        七: "站立凝视但未触碰，说明先筛选再投入，避免情绪投射。",
        八: "背身离场是关键动作，表示离开并非失败而是升级。",
        九: "稳定坐姿象征阶段满足，可进入“维持与分享”模式。",
        十: "开放张臂姿态代表关系扩展，适合公开承诺与共建未来。"
      },
      nude: {
        王牌: "本牌以圣杯与水流为主，服饰弱化，强调情感容器被打开。",
        二: "服饰对称突出平等关系，暗示双方都需承担沟通责任。",
        三: "节庆装束强调社交归属，关系品质来自共同体验。",
        四: "人物服饰内收，表现情绪抽离，提醒你先回到身体感受。",
        五: "黑袍覆盖画面，象征悲伤滤镜让你暂时看不见希望。",
        六: "孩童服饰朴素，强调纯真与无条件善意的疗愈力量。",
        七: "服饰并非核心，核心是杯中投射内容，先分清欲望与需求。",
        八: "行者披风象征独行边界，离开熟悉圈是必要成本。",
        九: "华服与排杯共同象征情绪富足，但也提醒别停在舒适区。",
        十: "家庭服饰日常化，代表幸福来自长期经营而非一次高潮。"
      }
    },
    星币: {
      symbolism: {
        王牌: "云手递出金币与花园小径，象征现实机会已可落地执行。",
        二: "人物抛接双币并有无限符号，表示资源调度与多线平衡。",
        三: "工匠与修士在教堂协作，象征专业分工与共同建造。",
        四: "人物紧抱金币并踩压两币，表示安全感焦虑与占有防御。",
        五: "两人雪中行过彩窗，象征匮乏处境与可用支持并存。",
        六: "富者施币并持天平，表示资源分配、援助和交换公平。",
        七: "农人倚杖看藤上星币，象征耕耘后的评估与耐心等待。",
        八: "工匠专注雕币，表示技能打磨、重复训练与职业投入。",
        九: "女子与猎鹰在庭园，象征独立成果、品位与自我掌控。",
        十: "家族、犬与宅邸同框，象征财富传承、家庭系统与长期稳定。"
      },
      posture: {
        王牌: "手势向外递币，动作是“把机会接到手里并开始执行”。",
        二: "持续抛接动作提示你要动态平衡，而不是追求一次到位。",
        三: "交谈加施工并行，说明现实推进要靠协同与专业沟通。",
        四: "收缩防守姿态明显，提醒你分辨“储备”与“僵化囤积”。",
        五: "步履艰难却在前行，行动重点是求助与保暖式过冬。",
        六: "施与受形成三角动作，提示建立清晰规则再谈互助。",
        七: "驻足观察姿态说明现在更适合复盘收益率与投入产出。",
        八: "重复雕刻动作强调基本功，日拱一卒会带来稳定复利。",
        九: "从容站姿代表成果可见，下一步是维护与升级标准。",
        十: "多代同场且动作舒缓，说明你在搭建可传承的长期系统。"
      },
      nude: {
        王牌: "园景与金币是主符号，服饰弱化，强调机会“已具象”。",
        二: "轻快服饰对应弹性调度，提醒保持机动性和现金流意识。",
        三: "工装与修士服形成角色分层，体现专业与制度互补。",
        四: "厚重服饰与抱币动作同频，暴露对失去的深层不安。",
        五: "破旧衣着直接呈现现实压力，也提示你看见真实处境。",
        六: "服饰对比显示资源差距，关键在分配机制是否公平透明。",
        七: "劳作服与果实并置，说明回报来自前期持续投入。",
        八: "工匠服饰强调职业身份，核心是技能资本而非短期运气。",
        九: "精致服装体现独立生活品质，代表“有余力”的现实状态。",
        十: "家族服饰代际并列，重点是价值观和资源如何向下传递。"
      }
    }
  };

  const suitData = suitMap[card.suit];
  if (!suitData) return null;
  return {
    symbolism: suitData.symbolism[rank],
    figure: `${card.name}里，人物与数量关系体现“${card.keywords.slice(0, 2).join("、")}”的阶段表达：${suitData.symbolism[rank]}`,
    posture: suitData.posture[rank],
    nude: suitData.nude[rank]
  };
}

function getCardSymbolism(card) {
  if (card.category === "大阿尔卡那") return card.symbolism;
  if (card.category === "宫廷牌") {
    return getCourtCardVisualMeta(card).symbolism;
  }
  if (card.category === "小阿尔卡那") {
    const meta = getMinorCardVisualMeta(card);
    return meta?.symbolism || card.symbolism;
  }
  return card.symbolism;
}

function getCardDetailNarrative(card) {
  const majorDetails = {
    愚者: {
      figure: "主角像“启程者”，代表你在未知前的初心、勇气和冒险欲。",
      posture: "脚步向前且视线向上，表示愿景感强；同时提醒你看清脚下风险。",
      nude: "服饰轻便而非裸露，象征轻装上阵、少包袱地进入新阶段。"
    },
    魔术师: {
      figure: "人物像“执行者”，代表把灵感转成行动与结果的能力。",
      posture: "一手指天一手指地，象征把上层想法落地到现实层面。",
      nude: "红白服饰体现意志与纯粹目标，重点是“有意识地使用资源”。"
    },
    女祭司: {
      figure: "人物像“内在观察者”，代表潜意识、直觉与静默判断力。",
      posture: "端坐不动表示先观察后行动，信息要慢慢显现。",
      nude: "厚重服饰象征边界与保留，提示你不要过早暴露底牌。"
    },
    皇后: {
      figure: "人物像“滋养者”，代表生命力、关系照料和创造丰盛。",
      posture: "安稳坐姿强调接纳与培育，适合慢养而非急推。",
      nude: "华丽服饰与自然环境并置，体现“被照顾感”和物质丰盈。"
    },
    皇帝: {
      figure: "人物像“结构制定者”，代表规则、秩序和责任承担。",
      posture: "直立稳坐与正面朝向，强调控制力和执行边界。",
      nude: "盔甲与披风象征权威与防御，提示你建立可执行框架。"
    },
    教皇: {
      figure: "人物像“导师/制度代表”，强调传统经验与规范学习。",
      posture: "祝福手势表示传递方法与价值，不是纯情绪判断。",
      nude: "庄重仪式服显示角色身份，提示按系统方法推进。"
    },
    恋人: {
      figure: "男女角色代表关系与价值选择，不只爱情，也关乎自我一致。",
      posture: "相互朝向象征连结与回应，天使居上代表高层价值校准。",
      nude: "裸露象征真实与无伪装，关系议题需要坦诚面对核心需求。"
    },
    战车: {
      figure: "人物像“驾驭者”，代表你对冲突力量的统合能力。",
      posture: "前进姿态说明适合推进，但必须先稳方向再加速。",
      nude: "战袍与铠甲象征纪律和防护，提醒你在推进中守边界。"
    },
    力量: {
      figure: "人物像“温柔掌控者”，代表以稳定情绪驯服本能。",
      posture: "柔和动作而非强压，意味着内在稳定比外在硬碰更有效。",
      nude: "服饰简洁重点不在身份，而在心性成熟度。"
    },
    隐者: {
      figure: "人物像“寻路者”，象征独处中的深度思考与答案沉淀。",
      posture: "持灯缓行表示慢下来才能看清方向。",
      nude: "包裹式长袍强调抽离外界噪音，先回到内在判断。"
    },
    命运之轮: {
      figure: "多重角色环绕轮盘，象征事件不只由你单点控制。",
      posture: "旋转结构代表周期变化，提示顺势调整而不是硬抗时机。",
      nude: "本牌服饰符号性强于身体表现，重点是因果与阶段转换。"
    },
    正义: {
      figure: "人物像“裁决者”，代表事实、责任与后果对齐。",
      posture: "坐姿稳定且持剑持秤，表示判断需同时看原则和证据。",
      nude: "正装与王座象征制度层面的公平，不宜情绪化处理。"
    },
    倒吊人: {
      figure: "人物像“主动暂停者”，代表换角度看问题。",
      posture: "倒立不是失败，而是有意识地停顿与重新理解。",
      nude: "服饰完整说明其停顿是自愿策略，而非被动崩盘。"
    },
    死神: {
      figure: "骑士与众人同框，象征旧阶段结束对各层面都会产生影响。",
      posture: "向前推进表示转化不可逆，越早接受越快重建。",
      nude: "盔甲与旗帜强调“结构性更替”，重点在更新而非惩罚。"
    },
    节制: {
      figure: "人物像“调和者”，代表把矛盾资源整合成可持续路径。",
      posture: "双杯导流动作表示节奏管理与能量分配。",
      nude: "服饰平衡而克制，强调中道与长期稳定。"
    },
    恶魔: {
      figure: "受束人物象征欲望、依附和心理惯性中的失控点。",
      posture: "链条存在但可挣脱，提示先识别“我被什么牵着走”。",
      nude: "裸露放大本能驱力，提醒建立边界与自我管理。"
    },
    高塔: {
      figure: "坠落人物象征旧认知被打破后的短期混乱。",
      posture: "闪电直击说明变化来得快，重点是及时重整而非否认。",
      nude: "服饰非重点，本牌核心在结构崩解与真相暴露。"
    },
    星星: {
      figure: "裸身人物代表疗愈后真实自我，回到信任与清澈。",
      posture: "一足入水一足着地，表示情感修复与现实重建同步。",
      nude: "裸露是关键符号：去防御、去伪装，回归本真。"
    },
    月亮: {
      figure: "犬狼与蟹象征本能层、情绪层和潜意识上浮。",
      posture: "路径延伸表示前路不明，需先辨真伪再行动。",
      nude: "月亮牌核心在心理投射，服饰线索次于情绪线索。"
    },
    太阳: {
      figure: "孩童代表纯粹生命力与直率表达，事件趋向明朗。",
      posture: "开放姿态说明能量外放，适合展示成果和主动沟通。",
      nude: "裸露象征无防备的真实与自信，强调坦诚带来顺畅。"
    },
    审判: {
      figure: "人物群像代表“回应召唤”的集体层面影响。",
      posture: "向上回应号角，表示需要做出关键决定并承担结果。",
      nude: "裸露象征复盘后的真实面对，不再躲在旧身份后。"
    },
    世界: {
      figure: "中心人物象征阶段整合与完成后的新循环入口。",
      posture: "舞动姿态代表流动完成，意味着闭环与升级同步发生。",
      nude: "轻衣与开放姿态象征完成后的自由度提升。"
    }
  };

  if (card.category === "大阿尔卡那" && majorDetails[card.name]) {
    return majorDetails[card.name];
  }

  if (card.category === "宫廷牌") {
    const meta = getCourtCardVisualMeta(card);
    return {
      figure: meta.figure,
      posture: meta.posture,
      nude: meta.nude
    };
  }

  if (card.category === "小阿尔卡那") {
    const meta = getMinorCardVisualMeta(card);
    if (meta) {
      return {
        figure: meta.figure,
        posture: meta.posture,
        nude: meta.nude
      };
    }
  }

  return {
    figure: "牌中人物代表你当前要面对的角色关系与心理位置。",
    posture: "姿势和动作用于判断事件推进方向、速度与阻滞点。",
    nude: "服饰与裸露反映边界感、身份感与真实程度。"
  };
}

function previewRowsForSpread(key, count) {
  if (key === "one-card") return [1];
  if (key === "three-card" || key === "situation-action-outcome" || key === "self-work") return [3];
  if (key === "cross-four") return [1, 2, 1];
  if (key === "five-core" || key === "relationship-five") return [3, 2];
  if (key === "celtic-cross") return [4, 3, 3];
  return [Math.min(count, 4)];
}

function spreadPreviewHtml(key, count) {
  const rows = previewRowsForSpread(key, count);
  return rows
    .map(
      (cells) =>
        `<div class="preview-row">${new Array(cells).fill('<span class="preview-cell"></span>').join("")}</div>`
    )
    .join("");
}

function renderSpreadOptions() {
  spreadOptionList.innerHTML = "";
  selectedSpreadText.textContent = spreadConfigs[selectedSpreadKey].name;
  Object.entries(spreadConfigs).forEach(([key, cfg]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `spread-option-btn${key === selectedSpreadKey ? " active" : ""}`;
    btn.innerHTML = `
      <div class="spread-option-name">${cfg.name}</div>
      <div class="spread-preview">${spreadPreviewHtml(key, cfg.positions.length)}</div>
    `;
    btn.addEventListener("click", () => {
      selectedSpreadKey = key;
      renderSpreadOptions();
      renderManualSelectors(selectedSpreadKey);
      isSpreadListOpen = false;
      spreadOptionList.classList.add("hidden");
    });
    spreadOptionList.appendChild(btn);
  });
}

function renderSpiritOptions() {
  spiritOptionItems.innerHTML = "";
  const currentSpirit = majorCards.find((card) => card.id === selectedSpiritId) || majorCards[0];
  selectedSpiritText.textContent = currentSpirit.name;
  const query = spiritSearchInput.value.trim();
  const cards = majorCards.filter((card) => card.name.includes(query));
  if (cards.length === 0) {
    spiritOptionItems.innerHTML = `<div class="picker-card-meta">未找到对应牌灵，请换个关键词。</div>`;
    return;
  }
  cards.forEach((card) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `spirit-option-btn${card.id === selectedSpiritId ? " active" : ""}`;
    btn.innerHTML = `
      ${cardThumbHtml(card)}
      <div class="spirit-option-name">${card.name}</div>
    `;
    btn.addEventListener("click", () => {
      selectedSpiritId = card.id;
      renderSpiritOptions();
      isSpiritListOpen = false;
      spiritOptionList.classList.add("hidden");
    });
    spiritOptionItems.appendChild(btn);
  });
}

function renderGuideQuestions() {
  const query = guideSearchInput.value.trim();
  const list = guideFaqs.filter((item) => item.q.includes(query) || item.a.includes(query));
  guideQuestionList.innerHTML = "";
  if (list.length === 0) {
    guideQuestionList.innerHTML = `<div class="picker-card-meta">未找到对应问题，请换个关键词。</div>`;
    return;
  }
  list.forEach((item) => {
    const wrap = document.createElement("article");
    wrap.className = "guide-item";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `secondary-btn guide-question-btn${selectedGuideQuestionId === item.id ? " active" : ""}`;
    btn.textContent = item.q;
    btn.addEventListener("click", () => {
      selectedGuideQuestionId = selectedGuideQuestionId === item.id ? "" : item.id;
      renderGuideQuestions();
    });
    wrap.appendChild(btn);

    if (selectedGuideQuestionId === item.id) {
      const answer = document.createElement("div");
      answer.className = "guide-inline-answer";
      answer.innerHTML = `<strong>${item.q}</strong><p>${item.a}</p>`;
      wrap.appendChild(answer);
    }

    guideQuestionList.appendChild(wrap);
  });
}

function renderManualSelectors(spreadKey) {
  const spread = spreadConfigs[spreadKey];
  manualSelections = spread.positions.map(() => ({
    cardId: "",
    direction: "upright"
  }));
  renderSpreadBoardByState();
}

function renderSpreadBoardByState() {
  const spread = spreadConfigs[selectedSpreadKey];
  spreadBoard.innerHTML = "";

  let pointer = 0;
  const rows = previewRowsForSpread(selectedSpreadKey, spread.positions.length);
  rows.forEach((rowSize) => {
    const row = document.createElement("div");
    row.className = "spread-board-row";
    for (let i = 0; i < rowSize; i += 1) {
      if (pointer >= spread.positions.length) break;
      const position = spread.positions[pointer];
      const current = manualSelections[pointer];
      const selectedCard = allCards.find((card) => card.id === current.cardId);
      const slot = document.createElement("div");
      slot.className = "spread-slot";
      slot.innerHTML = `
        <div class="spread-slot-pos">${position}</div>
        <button type="button" class="spread-slot-btn" data-index="${pointer}">
          ${
            selectedCard
              ? `${cardThumbHtml(selectedCard, current.direction === "reversed")}<div class="spread-slot-name">${selectedCard.name}</div>`
              : `<div class="card-thumb">?</div><div class="spread-slot-placeholder">点击卡面选牌</div>`
          }
        </button>
        <select class="spread-slot-direction" data-index="${pointer}">
          <option value="upright">正位</option>
          <option value="reversed">逆位</option>
        </select>
      `;
      row.appendChild(slot);
      pointer += 1;
    }
    spreadBoard.appendChild(row);
  });

  const directionNodes = [...spreadBoard.querySelectorAll(".spread-slot-direction")];
  directionNodes.forEach((node, index) => {
    node.value = manualSelections[index].direction;
    node.addEventListener("change", () => {
      manualSelections[index].direction = node.value;
    });
  });

  const slotNodes = [...spreadBoard.querySelectorAll(".spread-slot-btn")];
  slotNodes.forEach((node) => {
    node.addEventListener("click", () => {
      activeManualIndex = Number(node.dataset.index);
      pickerPositionLabel.textContent = `当前选择位置：${spread.positions[activeManualIndex]}`;
      pickerDialog.showModal();
    });
  });
}

function getPickerCards() {
  let cards = [];
  if (activePickerCategory === "major") {
    cards = majorCards;
  } else if (activePickerCategory === "minor") {
    cards = minorCards;
    cards = cards.filter((card) => card.suit === activePickerSuit);
  } else {
    cards = courtCards;
  }
  return cards;
}

function renderPickerCards() {
  pickerCardList.innerHTML = "";
  const query = pickerSearchInput.value.trim();
  const cards = getPickerCards().filter((card) => card.name.includes(query));
  if (cards.length === 0) {
    pickerCardList.innerHTML = `<div class="picker-card-meta">未找到匹配的牌，请换个关键词试试。</div>`;
    return;
  }
  cards.forEach((card) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "picker-card-item";
    item.innerHTML = `
      ${cardThumbHtml(card)}
      <div>
        <div class="card-name">${card.name}</div>
        <div class="picker-card-meta">${card.category}${card.suit ? ` · ${card.suit}` : ""}</div>
      </div>
    `;
    item.addEventListener("click", () => {
      if (activeManualIndex < 0) {
        return;
      }
      manualSelections[activeManualIndex].cardId = card.id;
      renderSpreadBoardByState();
      pickerDialog.close();
    });
    pickerCardList.appendChild(item);
  });
}

function initPickerDialog() {
  renderPickerCards();
}

function drawCards(count) {
  const shuffled = [...allCards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((card) => ({
    ...card,
    reversedDrawn: Math.random() < 0.35
  }));
}

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDailyCardSignature(card, reversed) {
  const symbolCore = (card.symbolism || "").split("，")[0];
  const directionTag = reversed ? "逆位" : "正位";
  if (card.category === "大阿尔卡那") {
    return reversed
      ? `${card.name}${directionTag}：${symbolCore}这条线在提醒你，先修正内在状态，再谈外部推进～～`
      : `${card.name}${directionTag}：${symbolCore}这条线是你今天最强提示，顺着它行动会更顺～～`;
  }
  if (card.category === "宫廷牌") {
    return reversed
      ? `${card.name}${directionTag}：牌面人设能量有点失衡，先调整沟通姿态再出手更稳～～`
      : `${card.name}${directionTag}：牌面人设能量在线，今天用对角色方式就会很加分～～`;
  }
  const rank = card.name.replace(card.suit || "", "");
  return reversed
    ? `${card.name}${directionTag}：${card.suit}${rank}的牌面符号在提醒你，别硬冲，先把卡点拆开～～`
    : `${card.name}${directionTag}：${card.suit}${rank}的牌面符号在给你信号，今天适合顺势推进关键一步～～`;
}

function getDailyCardCharmLine(card, reversed) {
  const suitCharm = {
    权杖: reversed ? "行动先减速，先定方向再发力～" : "行动先聚焦，一步到位比多线并行更强～",
    圣杯: reversed ? "关系先稳情绪，再说结论会更有效～" : "关系先给回应，真诚会带来好循环～",
    宝剑: reversed ? "观点先降火，先厘清事实再表达～" : "表达先清晰，边界说清反而更顺～",
    星币: reversed ? "资源先止损，先保稳定再扩张～" : "资源先落地，按计划执行就是好运放大器～"
  };
  if (card.category === "大阿尔卡那") {
    return reversed
      ? `小小行动咒语：${card.name}逆位这天，先做一件“修正动作”，再做“推进动作”～～`
      : `小小行动咒语：${card.name}正位这天，先做一件“对齐价值”的事，整天都会更顺～～`;
  }
  const line = suitCharm[card.suit] || (reversed ? "先收拢节奏，先修正再推进～" : "先做关键一步，今天宜稳步前进～");
  return `小小行动咒语：${line}`;
}

function getDailyFortuneText(card, reversed) {
  const actionTips = {
    权杖: "今天适合先做再调，别让“再想想”偷走你的行动火花～",
    圣杯: "今天多表达一点真实感受，关系会因为真诚变软一点点～",
    宝剑: "今天先把事实和边界说清楚，再谈情绪会顺很多～",
    星币: "今天先照顾现实秩序：时间、金钱、体力，稳住就是赢面～"
  };
  const reversedTips = [
    "逆位不是坏消息，是宇宙让你先减速排雷的温柔提醒～",
    "今天别急着全速冲刺，先把卡住的小结一点点解开～",
    "先整理内在节奏，再推进外在结果，反而会更顺喔～"
  ];
  const uprightTips = [
    "正位能量在线，今天适合稳稳推进，做一件就很漂亮啦～",
    "顺风感有了，别贪多，抓住一个重点冲就好～",
    "今天行动回报率不错，先迈出小一步，宇宙会接球～"
  ];
  const opener = getDailyCardSignature(card, reversed);
  const flowLine = reversed ? reversedTips[Math.floor(Math.random() * reversedTips.length)] : uprightTips[Math.floor(Math.random() * uprightTips.length)];
  const suitLine = card.suit ? actionTips[card.suit] || "今天把重心放在最具体的一步，别分心～" : "大牌出现说明今天更像“阶段课题日”，做选择时记得对齐内心价值～";
  const nudge = getDailyCardCharmLine(card, reversed);

  return {
    opener,
    vibe: `主旋律：${card.keywords.slice(0, 2).join("、")}（${reversed ? "逆位模式" : "正位模式"}）`,
    flowLine,
    suitLine,
    nudge
  };
}

function renderDailyCardResult(dailyData) {
  if (!dailyCardResult) return;
  const card = allCards.find((item) => item.id === dailyData.cardId);
  if (!card) {
    dailyCardResult.classList.add("hidden");
    return;
  }
  const isReversed = dailyData.reversed;
  const text = getDailyFortuneText(card, isReversed);
  dailyCardResult.classList.remove("hidden");
  dailyCardResult.innerHTML = `
    <div class="daily-card-visual">
      ${cardThumbHtml(card, isReversed)}
    </div>
    <div class="daily-card-info">
      <div class="daily-card-title">${card.name} · 今日运势</div>
      <p class="daily-card-line">${text.opener}</p>
      <p class="daily-card-line">${text.vibe}</p>
      <p class="daily-card-line">${text.flowLine}</p>
      <p class="daily-card-line">${text.suitLine}</p>
      <p class="daily-card-line">${nudgePrefix()}${text.nudge}</p>
    </div>
  `;
}

function nudgePrefix() {
  return "小小行动咒语：";
}

function drawDailyCard(force = false) {
  const key = getTodayKey();
  const storageKey = "tarot-daily-card-v1";
  if (!force) {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      try {
        const saved = JSON.parse(raw);
        if (saved && saved.date === key && saved.cardId) {
          renderDailyCardResult(saved);
          return;
        }
      } catch (error) {
        localStorage.removeItem(storageKey);
      }
    }
  }
  const card = drawCards(1)[0];
  const payload = {
    date: key,
    cardId: card.id,
    reversed: card.reversedDrawn
  };
  localStorage.setItem(storageKey, JSON.stringify(payload));
  renderDailyCardResult(payload);
}

function detectQuestionContext(question) {
  const q = question.trim();
  if (!q) {
    return { type: "general", label: "未指定问题主题" };
  }
  if (/(感情|恋爱|关系|复合|暧昧|婚|对方)/.test(q)) {
    return { type: "love", label: "感情关系" };
  }
  if (/(工作|事业|升职|跳槽|创业|职场|合作)/.test(q)) {
    return { type: "career", label: "事业工作" };
  }
  if (/(钱|财|收入|投资|副业|开销|资源)/.test(q)) {
    return { type: "money", label: "金钱资源" };
  }
  if (/(学习|考试|学校|证书|备考)/.test(q)) {
    return { type: "study", label: "学习成长" };
  }
  return { type: "general", label: "综合主题" };
}

function questionDrivenAdvice(context, cards) {
  const cupCount = cards.filter((c) => c.suit === "圣杯").length;
  const wandCount = cards.filter((c) => c.suit === "权杖").length;
  const swordCount = cards.filter((c) => c.suit === "宝剑").length;
  const pentacleCount = cards.filter((c) => c.suit === "星币").length;

  if (context.type === "love") {
    return cupCount >= 1
      ? "感情线：圣杯能量有出现，关系修复与情绪表达是关键，优先处理“是否说真话、是否给回应”这两个点。"
      : "感情线：情感牌偏少，当前更偏理性评估或现实权衡，建议增加一次深度沟通来校准彼此预期。";
  }
  if (context.type === "career") {
    return wandCount + pentacleCount >= 2
      ? "事业线：行动与资源牌较强，适合推进项目、投递和谈资源，重点看“交付节奏 + 可量化成果”。"
      : "事业线：思考多于行动，建议缩小目标范围，先完成一个可交付里程碑再扩展。";
  }
  if (context.type === "money") {
    return pentacleCount >= 1
      ? "财务线：星币能量出现，重点是现金流管理、预算边界与长期稳定增长，不建议情绪化决策。"
      : "财务线：资源牌偏少，先补账目结构和应急金，再考虑投资或扩张。";
  }
  if (context.type === "study") {
    return swordCount >= 1
      ? "学习线：宝剑能量出现，适合用“输入-输出-复盘”闭环提升效率，重视错题与反馈。"
      : "学习线：目前偏体验驱动，建议先建固定节奏（时间块 + 周复盘）来稳住执行。";
  }
  return "综合线：先把牌面建议落地成 1-2 个可执行动作，并在一周内记录反馈，再做下一轮调整。";
}

function positionQuestionFocus(contextType, position) {
  if (/(过去|过去影响|潜意识基础|近期过去)/.test(position)) return "这一位重点看“问题为什么会形成”。";
  if (/(现在|现状|你的状态|外部环境)/.test(position)) return "这一位重点看“你现在正处在哪个阶段”。";
  if (/(未来|发展|结果|趋势|最终趋势|近期未来)/.test(position)) return "这一位重点看“如果按当前路径走，会发生什么”。";
  if (/建议|关键问题|挑战|功课|目标/.test(position)) return "这一位重点看“你接下来最该做的动作”。";
  if (contextType === "love") return "这一位用于回答关系推进中的关键切面。";
  if (contextType === "career") return "这一位用于回答事业推进中的关键切面。";
  if (contextType === "money") return "这一位用于回答财务安排中的关键切面。";
  if (contextType === "study") return "这一位用于回答学习执行中的关键切面。";
  return "这一位用于回答你提问中的关键切面。";
}

function getCardEvidence(card) {
  const direction = card.reversedDrawn ? "逆位" : "正位";
  const keyPart = card.keywords.slice(0, 3).join("、");
  const elementPart = card.suit ? `${card.suit}主题` : "大牌课题";
  const symbolPart = (card.symbolism || "").split("，")[0];
  return `${card.name}${direction}对应${elementPart}，关键词偏${keyPart}，牌面符号显示“${symbolPart}”。`;
}

function positionConcreteAnswer(position, card, questionText, contextType) {
  const q = questionText.trim() || "当前问题";
  const directionHint = card.reversedDrawn ? "先修正阻力再推进" : "可以推进但要稳节奏";
  const suitHint = {
    权杖: "行动和推进速度会是关键变量。",
    圣杯: "情绪回应和沟通温度会直接影响结果。",
    宝剑: "信息清晰度和边界定义会决定成败。",
    星币: "资源分配和现实执行力是核心。"
  };
  const topicHint = suitHint[card.suit] || "这张大牌提示你先对齐核心价值再做决定。";
  return `针对“${q}”，在【${position}】位的直接回答是：${directionHint}，且${topicHint}`;
}

function buildActionChecklist(contextType, cards, questionText) {
  const reversedCount = cards.filter((card) => card.reversedDrawn).length;
  const q = questionText.trim();
  const base = [];
  if (q) {
    base.push(`把问题“${q}”拆成一个本周可验证指标（例如回复频率/交付节点/现金结余/学习时长）。`);
  }
  if (contextType === "love") {
    base.push("48小时内发起一次结构化沟通：事实→感受→需求→下一步安排。");
    base.push("写下双方各3条底线与期待，避免后续误解。");
  } else if (contextType === "career") {
    base.push("本周只锁定一个里程碑成果，并明确交付日期。");
    base.push("把任务分成“必须完成/可延后”，每天复盘一次进度。");
  } else if (contextType === "money") {
    base.push("先做7天资金流水记录，找出可立刻优化的两项支出。");
    base.push("所有新投入先设上限，先保现金流再谈增长。");
  } else if (contextType === "study") {
    base.push("按“输入30分钟+输出15分钟+复盘10分钟”执行一周。");
    base.push("每晚记录1个错点和1个改进动作，避免重复踩坑。");
  } else {
    base.push("先做一个最小可行动作（<30分钟），用结果替代空想。");
    base.push("3天后只根据客观反馈调整，不因情绪频繁换方向。");
  }
  base.push(
    reversedCount >= Math.ceil(cards.length / 2)
      ? "逆位较多：先清障再冲刺，重要决定建议延后半天到一天确认。"
      : "正位较多：可以推进，但每2天做一次阶段检查防止过冲。"
  );
  return base;
}

function buildOverallTrend(context, cards, questionText) {
  const majorCount = cards.filter((c) => c.category === "大阿尔卡那").length;
  const reversedCount = cards.filter((c) => c.reversedDrawn).length;
  const q = questionText.trim();
  const topCards = cards
    .slice(0, 3)
    .map((card) => `${card.name}${card.reversedDrawn ? "逆" : "正"}`)
    .join("、");

  const lines = [];
  lines.push(`关键牌面是：${topCards}。`);
  lines.push(
    majorCount >= 2
      ? "大牌偏多，说明你问的不是小波动，而是阶段性转向。"
      : "小牌偏多，说明结果主要取决于你接下来一周的执行细节。"
  );
  lines.push(
    reversedCount >= Math.ceil(cards.length / 2)
      ? "逆位占比偏高，结论不是“不能做”，而是“需要先修正路径再做”。"
      : "正位占比偏高，方向可行，但要按节奏推进，避免后劲不足。"
  );
  if (q) {
    lines.push(`回到你的问题“${q}”，趋势倾向是：先做可验证的小动作，再根据反馈决定是否加码。`);
  } else {
    lines.push("你未给出具体问题，建议先锁定一个明确目标再抽牌，解读会更精准。");
  }
  if (context.type === "love") lines.push("感情主题下，是否愿意坦诚表达与稳定回应，是结果分水岭。");
  if (context.type === "career") lines.push("事业主题下，是否能形成可交付成果，是趋势变好的关键。");
  if (context.type === "money") lines.push("财务主题下，先稳现金流与预算边界，再谈增长最安全。");
  if (context.type === "study") lines.push("学习主题下，复盘频率比学习时长更影响最终结果。");
  return lines.join(" ");
}

function inferQuestionIntent(question) {
  const q = question.trim();
  if (!q) {
    return { askType: "general", subject: "当前议题", original: "" };
  }
  if (/(能不能|是否|可不可以|行不行|适不适合|会不会)/.test(q)) {
    return { askType: "yesno", subject: q, original: q };
  }
  if (/(什么时候|何时|多久|几天|几周|几个月)/.test(q)) {
    return { askType: "timing", subject: q, original: q };
  }
  if (/(怎么做|如何|怎么办|该怎么)/.test(q)) {
    return { askType: "method", subject: q, original: q };
  }
  return { askType: "general", subject: q, original: q };
}

function calcDecisionScore(contextType, cards) {
  const suitBoost = {
    love: { 圣杯: 2, 权杖: 1, 宝剑: 0, 星币: 0 },
    career: { 权杖: 2, 星币: 2, 宝剑: 1, 圣杯: 0 },
    money: { 星币: 3, 宝剑: 1, 权杖: 1, 圣杯: 0 },
    study: { 宝剑: 2, 星币: 1, 权杖: 1, 圣杯: 0 },
    general: { 权杖: 1, 星币: 1, 宝剑: 1, 圣杯: 1 }
  };
  const map = suitBoost[contextType] || suitBoost.general;
  let score = 0;
  cards.forEach((card) => {
    score += card.reversedDrawn ? -2 : 2;
    if (card.category === "大阿尔卡那") score += card.reversedDrawn ? -1 : 1;
    if (card.suit && map[card.suit]) score += map[card.suit];
  });
  return score;
}

function buildDecisionSummary(contextType, intent, cards) {
  const score = calcDecisionScore(contextType, cards);
  const reversedCount = cards.filter((c) => c.reversedDrawn).length;
  let verdict = "建议先观望，优先清理阻力后再推进。";
  if (score >= 10) verdict = "可以推进，而且当前推进窗口不错。";
  else if (score >= 5) verdict = "可以推进，但要带条件推进，边做边校准。";
  else if (score >= 1) verdict = "谨慎推进，先小步试错，不建议一次性重投入。";

  if (intent.askType === "timing") {
    if (reversedCount >= Math.ceil(cards.length / 2)) {
      verdict = `${verdict} 时间上建议先用 7-14 天修正策略，再看是否提速。`;
    } else {
      verdict = `${verdict} 时间上建议 3-7 天先执行首轮动作，第二周看反馈加码。`;
    }
  }
  return verdict;
}

function pickKeyEvidence(cards) {
  return [...cards]
    .sort((a, b) => {
      const av = (a.category === "大阿尔卡那" ? 2 : 0) + (a.reversedDrawn ? 1 : 0);
      const bv = (b.category === "大阿尔卡那" ? 2 : 0) + (b.reversedDrawn ? 1 : 0);
      return bv - av;
    })
    .slice(0, 3);
}

function buildTimingHint(cards) {
  const reversedCount = cards.filter((c) => c.reversedDrawn).length;
  const majorCount = cards.filter((c) => c.category === "大阿尔卡那").length;
  if (reversedCount >= Math.ceil(cards.length / 2)) {
    return "时间节奏：先排障再推进。建议先用 3 天处理卡点，随后再连续执行 4-7 天。";
  }
  if (majorCount >= 2) {
    return "时间节奏：这是阶段性议题，建议按“本周起步-下周复盘-第三周定方向”推进。";
  }
  return "时间节奏：短周期可见反馈。建议先执行 3-5 天，再按结果微调。";
}

function spiritTone(spiritId) {
  const spiritCard = majorCards.find((card) => card.id === spiritId) || majorCards[0];
  return {
    name: spiritCard.name,
    message: `牌灵 ${spiritCard.name}：主题偏向${spiritCard.keywords.join("、")}。提示你关注“${spiritCard.symbolism}”这条线索。`
  };
}

function createSpreadAnalysis(spreadKey, drawnCards, questionText, spiritKey) {
  const spread = spreadConfigs[spreadKey];
  const lines = [];
  const context = detectQuestionContext(questionText);
  const intent = inferQuestionIntent(questionText);
  const cleanQuestion = questionText.trim();
  const spiritInfo = spiritKey ? spiritTone(spiritKey) : null;
  const keyEvidence = pickKeyEvidence(drawnCards);
  const reversedCards = drawnCards.filter((card) => card.reversedDrawn);
  const uprightCards = drawnCards.filter((card) => !card.reversedDrawn);

  lines.push("【核心结论】");
  lines.push(`结论：${buildDecisionSummary(context.type, intent, drawnCards)}`);
  lines.push(`问题：${cleanQuestion || "未输入（当前为通用解读）"}`);
  lines.push(`主题：${cleanQuestion ? context.label : "综合主题"} ｜ 牌阵：${spread.name}`);
  lines.push("");
  lines.push("【关键证据】");
  keyEvidence.forEach((card, idx) => {
    const direction = card.reversedDrawn ? "逆位" : "正位";
    lines.push(`${idx + 1}. ${card.name}（${direction}）→ ${getCardEvidence(card)}`);
  });
  lines.push("");
  lines.push("【对题解答（按牌位）】");
  drawnCards.forEach((card, index) => {
    const pos = spread.positions[index];
    const direction = card.reversedDrawn ? "逆位" : "正位";
    const shortMeaning = (card.reversedDrawn ? card.reversed : card.upright).replace(/同时在.+$/, "").replace(/在.+位置出现逆位.+$/, "");
    lines.push(
      `- ${pos}｜${card.name}（${direction}）：${positionConcreteAnswer(pos, card, cleanQuestion, context.type)} ${shortMeaning}`
    );
  });
  lines.push("");
  lines.push("【风险与助力】");
  if (reversedCards.length > 0) {
    lines.push(`阻力牌：${reversedCards.map((card) => card.name).join("、")}。先处理这些点，不然会拖慢结果。`);
  } else {
    lines.push("阻力牌较少：当前重点是稳定执行，而不是反复犹豫。");
  }
  if (uprightCards.length > 0) {
    lines.push(`助力牌：${uprightCards.map((card) => card.name).join("、")}。优先借这几张牌代表的资源推进。`);
  }
  lines.push("");
  lines.push("【下一步（精简执行）】");
  buildActionChecklist(context.type, drawnCards, cleanQuestion)
    .slice(0, 3)
    .forEach((item, idx) => {
      lines.push(`${idx + 1}. ${item}`);
    });
  lines.push(`4. ${buildTimingHint(drawnCards)}`);
  if (spiritInfo) {
    lines.push(`牌灵补充：${spiritInfo.name}提醒你优先关注“${spiritInfo.message.replace(/^牌灵 .+?：/, "")}”`);
  }

  return lines.join("\n");
}

function renderSpreadCards(spread, cards) {
  spreadResult.innerHTML = "";
  let pointer = 0;
  const rows = previewRowsForSpread(selectedSpreadKey, spread.positions.length);
  rows.forEach((rowSize) => {
    const row = document.createElement("div");
    row.className = "spread-board-row";
    for (let i = 0; i < rowSize; i += 1) {
      if (pointer >= cards.length) break;
      const card = cards[pointer];
      const direction = card.reversedDrawn ? "逆位" : "正位";
      const item = document.createElement("div");
      item.className = "draw-card";
      item.innerHTML = `
        <div class="draw-card-pos">${spread.positions[pointer]}</div>
        <div class="draw-card-face">
          ${cardThumbHtml(card, card.reversedDrawn)}
          <div class="spread-slot-name">${card.name}</div>
        </div>
        <div class="draw-card-meta">${direction}</div>
      `;
      row.appendChild(item);
      pointer += 1;
    }
    spreadResult.appendChild(row);
  });
}

categoryTabs.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof HTMLButtonElement) || !target.dataset.category) {
    return;
  }
  activeCategory = target.dataset.category;
  [...categoryTabs.querySelectorAll(".tab")].forEach((tab) => tab.classList.remove("active"));
  target.classList.add("active");
  minorSuitTabs.classList.toggle("hidden", activeCategory !== "minor");
  renderCategory(activeCategory);
});

minorSuitTabs.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof HTMLButtonElement) || !target.dataset.suit) {
    return;
  }
  activeMinorSuit = target.dataset.suit;
  [...minorSuitTabs.querySelectorAll(".tab")].forEach((tab) => tab.classList.remove("active"));
  target.classList.add("active");
  renderCategory("minor");
});

function openHomeSection(section) {
  const showLearn = section === "learn";
  const showAnswer = section === "answer";
  const showGuide = section === "guide";

  homePanel.classList.add("hidden");
  backMenuBtn.classList.remove("hidden");

  learnPanel.classList.toggle("hidden", !showLearn);
  answerPanel.classList.toggle("hidden", !showAnswer);
  guidePanel.classList.toggle("hidden", !showGuide);

  learnArea.classList.toggle("hidden", !showLearn);
  spreadArea.classList.toggle("hidden", !showAnswer);
  guideArea.classList.toggle("hidden", !showGuide);

  toggleLearnBtn.classList.toggle("active", showLearn);
  openSpreadBtn.classList.toggle("active", showAnswer);
  toggleGuideBtn.classList.toggle("active", showGuide);

  if (showGuide) {
    renderGuideQuestions();
  }
}

function showHomeOnly() {
  homePanel.classList.remove("hidden");
  backMenuBtn.classList.add("hidden");

  learnPanel.classList.add("hidden");
  answerPanel.classList.add("hidden");
  guidePanel.classList.add("hidden");

  learnArea.classList.add("hidden");
  spreadArea.classList.add("hidden");
  guideArea.classList.add("hidden");

  toggleLearnBtn.classList.remove("active");
  openSpreadBtn.classList.remove("active");
  toggleGuideBtn.classList.remove("active");
}

function setManualMode(open) {
  isManualModeOpen = open;
  manualCardSelectionArea.classList.toggle("hidden", !open);
  spiritManualArea.classList.toggle("hidden", !open);
  if (drawBtn) {
    drawBtn.classList.toggle("hidden", open);
  }
  manualAnalyzeBtn.classList.toggle("active", open);
  if (!open) {
    isSpiritListOpen = false;
    spiritOptionList.classList.add("hidden");
  }
}

function setRandomMode(open) {
  isRandomModeOpen = open;
  if (manualAnalyzeBtn) {
    manualAnalyzeBtn.classList.toggle("hidden", open);
  }
  if (drawBtn) {
    drawBtn.classList.toggle("active", open);
  }
  if (!open) {
    spreadResult.innerHTML = "";
    analysisResult.textContent = "";
  }
}

openSpreadBtn.addEventListener("click", () => openHomeSection("answer"));
toggleLearnBtn.addEventListener("click", () => openHomeSection("learn"));
toggleGuideBtn.addEventListener("click", () => openHomeSection("guide"));
backMenuBtn.addEventListener("click", () => showHomeOnly());
jumpSpiritGuideBtn.addEventListener("click", () => {
  openHomeSection("guide");
  selectedGuideQuestionId = "spirit";
  guideSearchInput.value = "";
  renderGuideQuestions();
});

if (drawBtn) {
  drawBtn.addEventListener("click", () => {
    if (isRandomModeOpen) {
      setRandomMode(false);
      return;
    }
    setManualMode(false);
    setRandomMode(true);
    const spreadKey = selectedSpreadKey;
    const spread = spreadConfigs[spreadKey];
    const drawnCards = drawCards(spread.positions.length);

    renderSpreadCards(spread, drawnCards);
    analysisResult.textContent = createSpreadAnalysis(
      spreadKey,
      drawnCards,
      questionInput.value,
      ""
    );
  });
}

manualAnalyzeBtn.addEventListener("click", () => {
  if (isManualModeOpen) {
    setManualMode(false);
    return;
  }
  setRandomMode(false);
  setManualMode(true);
  analysisResult.textContent = "已进入实体抽卡模式：请先选择牌灵和每个牌位卡牌，再点击“开始解读当前实体抽卡”。";
});

manualRunBtn.addEventListener("click", () => {
  const spreadKey = selectedSpreadKey;
  const spread = spreadConfigs[spreadKey];
  if (manualSelections.length !== spread.positions.length) {
    return;
  }

  const selectedIds = manualSelections.map((item) => item.cardId);
  if (selectedIds.some((id) => !id)) {
    analysisResult.textContent = "请先为每个牌阵位置选择一张塔罗牌。";
    return;
  }

  const duplicated = selectedIds.find((id, idx) => selectedIds.indexOf(id) !== idx);
  if (duplicated) {
    analysisResult.textContent = "检测到重复选牌。请检查后再解读（同一副牌不应重复出现）。";
    return;
  }

  const chosenCards = selectedIds.map((id, index) => {
    const card = allCards.find((item) => item.id === id);
    return {
      ...card,
      reversedDrawn: manualSelections[index].direction === "reversed"
    };
  });

  renderSpreadCards(spread, chosenCards);
  analysisResult.textContent = createSpreadAnalysis(
    spreadKey,
    chosenCards,
    questionInput.value,
    selectedSpiritId
  );
});

closeDialogBtn.addEventListener("click", () => {
  cardDialog.close();
});

closePickerBtn.addEventListener("click", () => {
  pickerDialog.close();
});

pickerCategoryTabs.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof HTMLButtonElement) || !target.dataset.pickerCategory) {
    return;
  }
  activePickerCategory = target.dataset.pickerCategory;
  [...pickerCategoryTabs.querySelectorAll(".tab")].forEach((tab) => tab.classList.remove("active"));
  target.classList.add("active");
  pickerSuitTabs.classList.toggle("hidden", activePickerCategory !== "minor");
  renderPickerCards();
});

pickerSuitTabs.addEventListener("click", (e) => {
  const target = e.target;
  if (!(target instanceof HTMLButtonElement) || !target.dataset.pickerSuit) {
    return;
  }
  activePickerSuit = target.dataset.pickerSuit;
  [...pickerSuitTabs.querySelectorAll(".tab")].forEach((tab) => tab.classList.remove("active"));
  target.classList.add("active");
  renderPickerCards();
});

pickerSearchInput.addEventListener("input", () => {
  renderPickerCards();
});

toggleSpreadListBtn.addEventListener("click", () => {
  isSpreadListOpen = !isSpreadListOpen;
  spreadOptionList.classList.toggle("hidden", !isSpreadListOpen);
});

toggleSpiritListBtn.addEventListener("click", () => {
  isSpiritListOpen = !isSpiritListOpen;
  spiritOptionList.classList.toggle("hidden", !isSpiritListOpen);
});

spiritSearchInput.addEventListener("input", () => {
  renderSpiritOptions();
  if (!isSpiritListOpen) {
    isSpiritListOpen = true;
    spiritOptionList.classList.remove("hidden");
  }
});

guideSearchInput.addEventListener("input", () => {
  renderGuideQuestions();
});

if (dailyDrawBtn) {
  dailyDrawBtn.addEventListener("click", () => {
    drawDailyCard(true);
  });
}

if (spiritPetBtn) {
  spiritPetBtn.addEventListener("click", () => {
    renderPetOptions();
    petPickerDialog.showModal();
  });
}

if (savePetSelectionBtn) {
  savePetSelectionBtn.addEventListener("click", () => {
    if (selectedPetIds.length === 0) {
      selectedPetIds = ["cat"];
    }
    persistPetSelection();
    respawnPets();
    petPickerDialog.close();
  });
}

if (closePetPickerBtn) {
  closePetPickerBtn.addEventListener("click", () => {
    petPickerDialog.close();
  });
}

if (petActionMenu) {
  petActionMenu.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const action = target.dataset.petAction;
    if (!action || !activePetActorId) return;
    const actor = petActors.find((item) => item.id === activePetActorId);
    if (!actor) return;
    if (action === "home") {
      removePetActor(actor);
      return;
    }
    setPetAction(actor, action);
    closePetActionMenu();
  });
}

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.closest(".pet-sprite") || target.closest("#petActionMenu")) return;
  closePetActionMenu();
});

window.addEventListener("resize", () => {
  petActors.forEach((actor) => {
    clampPetPosition(actor);
    paintPet(actor);
  });
});

renderSpreadOptions();
renderSpiritOptions();
initPickerDialog();
renderManualSelectors(selectedSpreadKey);
setManualMode(false);
setRandomMode(false);
drawDailyCard();
loadPetSelection();
if (selectedPetIds.length === 0) {
  selectedPetIds = ["cat"];
}
respawnPets();
startPetTicker();
showHomeOnly();
minorSuitTabs.classList.add("hidden");
pickerSuitTabs.classList.add("hidden");
cardList.innerHTML = "";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
