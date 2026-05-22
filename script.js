const slides = [
  "2026 專業美甲全攻略",
  "2026 美學趨勢分類",
  "手型與甲型診斷",
  "職人的武器庫",
  "頂級沙龍的節奏",
  "俄式保養解析",
  "凝膠三層結構",
  "穿戴甲效率方案",
  "後續保養與安全卸除",
  "從修飾工作到美學顧問"
];

const trends = {
  clean: {
    title: "裸感淨透，讓手部線條更乾淨。",
    text: "以透膚底色、細緻光澤與極少裝飾建立高級感，適合想讓指尖看起來修長、乾淨、耐看的客人。"
  },
  tech: {
    title: "玻璃科技，讓光線成為裝飾。",
    text: "用透亮材質、冷調反射與精準線條營造未來感，適合喜歡俐落、摩登、帶一點實驗性的風格。"
  },
  mist: {
    title: "雲霧柔白，保留溫柔但不失焦。",
    text: "奶白、霧面與柔和漸層讓指尖有空氣感，適合婚禮、日常工作與不想太張揚的精緻派。"
  }
};

const steps = [
  {
    time: "10-15 mins",
    title: "先判斷甲況，再決定設計。",
    text: "清潔手部、觀察甲面油水與形狀，讓後續建構不是只追求漂亮，而是貼合真實指甲狀態。"
  },
  {
    time: "10-15 mins",
    title: "修型會先決定手部比例。",
    text: "圓形、方圓、杏仁或短甲都會改變視覺延展，這一步把設計從圖案拉回手型本身。"
  },
  {
    time: "15-20 mins",
    title: "甘皮處理讓邊緣乾淨放大。",
    text: "乾淨甲緣能讓上色更細緻，也讓完工後的持久度與精緻感一起提升。"
  },
  {
    time: "30-50 mins",
    title: "色彩與建構一起完成輪廓。",
    text: "底層、色層、封層不是只為了顏色，它們一起控制厚度、光澤和耐用度。"
  },
  {
    time: "5-10 mins",
    title: "收尾不是結束，是保養開始。",
    text: "檢查邊緣、補充指緣油、說明卸除原則，讓漂亮延續到下一次回店。"
  }
];

const layers = {
  top: {
    kicker: "Top Gel",
    title: "封層決定光澤與防護。",
    text: "像透明護盾，把色彩、亮片與建構包覆住，也讓指尖呈現乾淨明亮的完成感。"
  },
  color: {
    kicker: "Color Gel",
    title: "色層負責情緒與風格。",
    text: "裸感、雲霧白、玻璃光或深色線條都在這一層完成，是最直接被看見的美學語言。"
  },
  base: {
    kicker: "Base Gel",
    title: "底層讓凝膠穩定附著。",
    text: "底膠的平整度影響後續所有層次，好的底層會讓作品看起來更薄、更穩、更耐久。"
  },
  nail: {
    kicker: "Natural Nail",
    title: "自然甲是所有設計的地基。",
    text: "真正專業的美甲不會忽略原生甲況；健康、厚薄、油水與甲面弧度都會改變做法。"
  }
};

const compare = {
  salon: {
    kicker: "Time Efficiency",
    title: "傳統凝膠適合完整客製服務。",
    text: "需要現場修型、上色、建構與照燈，時間較長，但能完整對應每位客人的甲況。"
  },
  presson: {
    kicker: "Fast Beauty",
    title: "穿戴甲把完成度變成可快速切換的配件。",
    text: "適合活動、拍攝、臨時造型與忙碌日程，用更短時間取得完整視覺效果。"
  }
};

const quiz = {
  clean: {
    kicker: "Clean Sheer",
    title: "你適合裸感淨透系。",
    text: "主視覺可以使用透膚底色、細銀線、低對比珍珠光，讓整體看起來像高級保養而不是厚重裝飾。"
  },
  tech: {
    kicker: "Glass Tech",
    title: "你適合玻璃科技系。",
    text: "適合加入鏡面、冰藍反光、直線切割與微金屬元素，網站互動可以更俐落、有速度感。"
  },
  soft: {
    kicker: "Cloud White",
    title: "你適合雲霧柔白系。",
    text: "用奶白、柔粉、霧面與漸層做主調，搭配溫柔但精準的流程敘事，很適合沙龍新客入口。"
  }
};

let currentSlide = 0;
const featuredSlide = document.querySelector("#featuredSlide");
const slideCounter = document.querySelector("#slideCounter");
const slideCaption = document.querySelector("#slideCaption");
const thumbs = [...document.querySelectorAll(".thumb")];

function setSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  featuredSlide.style.opacity = "0";
  window.setTimeout(() => {
    featuredSlide.src = `assets/slide-${String(currentSlide + 1).padStart(2, "0")}.png`;
    featuredSlide.alt = `簡報第 ${currentSlide + 1} 頁`;
    slideCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / 10`;
    slideCaption.textContent = slides[currentSlide];
    thumbs.forEach((thumb, thumbIndex) => thumb.classList.toggle("active", thumbIndex === currentSlide));
    featuredSlide.style.opacity = "1";
  }, 140);
}

document.querySelector(".prev").addEventListener("click", () => setSlide(currentSlide - 1));
document.querySelector(".next").addEventListener("click", () => setSlide(currentSlide + 1));
thumbs.forEach((thumb) => thumb.addEventListener("click", () => setSlide(Number(thumb.dataset.index))));

document.querySelectorAll(".trend-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".trend-tab").forEach((item) => {
      item.classList.toggle("active", item === tab);
      item.setAttribute("aria-selected", item === tab ? "true" : "false");
    });
    const item = trends[tab.dataset.trend];
    document.querySelector("#trendTitle").textContent = item.title;
    document.querySelector("#trendText").textContent = item.text;
  });
});

document.querySelectorAll(".step").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".step").forEach((item) => item.classList.toggle("active", item === button));
    const item = steps[Number(button.dataset.step)];
    document.querySelector("#stepTime").textContent = item.time;
    document.querySelector("#stepTitle").textContent = item.title;
    document.querySelector("#stepText").textContent = item.text;
  });
});

document.querySelectorAll(".layer").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".layer").forEach((item) => item.classList.toggle("active", item === button));
    const item = layers[button.dataset.layer];
    document.querySelector("#layerKicker").textContent = item.kicker;
    document.querySelector("#layerTitle").textContent = item.title;
    document.querySelector("#layerText").textContent = item.text;
  });
});

document.querySelectorAll(".compare-option").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".compare-option").forEach((item) => item.classList.toggle("active", item === button));
    const item = compare[button.dataset.mode];
    document.querySelector("#compareKicker").textContent = item.kicker;
    document.querySelector("#compareTitle").textContent = item.title;
    document.querySelector("#compareText").textContent = item.text;
  });
});

document.querySelectorAll(".quiz-options button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".quiz-options button").forEach((item) => item.classList.toggle("active", item === button));
    const item = quiz[button.dataset.answer];
    document.querySelector("#quizKicker").textContent = item.kicker;
    document.querySelector("#quizTitle").textContent = item.title;
    document.querySelector("#quizText").textContent = item.text;
  });
});

document.querySelector(".sound-toggle").addEventListener("click", (event) => {
  const active = !document.body.classList.contains("sparkle");
  document.body.classList.toggle("sparkle", active);
  event.currentTarget.setAttribute("aria-pressed", active ? "true" : "false");
});

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

window.setInterval(() => {
  const gallery = document.querySelector("#gallery");
  const rect = gallery.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.35 && rect.bottom > window.innerHeight * 0.35) {
    setSlide(currentSlide + 1);
  }
}, 5200);
