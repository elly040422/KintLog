// ===== 공통: 사이드바 =====
const sidebar = document.querySelector("#sidebar");
const toggleButton = document.querySelector("#toggleSidebar");

if (sidebar && toggleButton) {
  toggleButton.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
  });
}

// ===== 공통: 계산기 탭 =====
const tabButtons = document.querySelectorAll(".tab-btn[data-tab]");
const stitchPanel = document.querySelector("#stitchPanel");
const rowPanel = document.querySelector("#rowPanel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!stitchPanel || !rowPanel) return;

    tabButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const target = button.dataset.tab;

    if (target === "stitch") {
      stitchPanel.classList.remove("hidden");
      rowPanel.classList.add("hidden");
    }

    if (target === "row") {
      rowPanel.classList.remove("hidden");
      stitchPanel.classList.add("hidden");
    }
  });
});

// ===== 게이지 계산기 =====
const stitchGaugeInput = document.querySelector("#stitchGauge");
const targetWidthInput = document.querySelector("#targetWidth");
const stitchResult = document.querySelector("#stitchResult");

function calculateStitches() {
  const gauge = Number(stitchGaugeInput.value);
  const width = Number(targetWidthInput.value);

  if (!gauge || !width) {
    stitchResult.textContent = "입력값을 넣으면 필요한 코 수가 여기에 표시됩니다.";
    return;
  }

  const result = Math.round((gauge * width) / 10);
  stitchResult.textContent = `필요한 코 수는 약 ${result}코입니다.`;
}

if (stitchGaugeInput && targetWidthInput && stitchResult) {
  stitchGaugeInput.addEventListener("input", calculateStitches);
  targetWidthInput.addEventListener("input", calculateStitches);
}

// ===== 단 수 계산기 =====
const rowGaugeInput = document.querySelector("#rowGauge");
const targetHeightInput = document.querySelector("#targetHeight");
const rowResult = document.querySelector("#rowResult");

function calculateRows() {
  const gauge = Number(rowGaugeInput.value);
  const height = Number(targetHeightInput.value);

  if (!gauge || !height) {
    rowResult.textContent = "입력값을 넣으면 필요한 단 수가 여기에 표시됩니다.";
    return;
  }

  const result = Math.round((gauge * height) / 10);
  rowResult.textContent = `필요한 단 수는 약 ${result}단입니다.`;
}

if (rowGaugeInput && targetHeightInput && rowResult) {
  rowGaugeInput.addEventListener("input", calculateRows);
  targetHeightInput.addEventListener("input", calculateRows);
}

// ===== 실 비용 계산기 =====
const yarnPriceInput = document.querySelector("#yarnPrice");
const yarnCountInput = document.querySelector("#yarnCount");
const yarnResult = document.querySelector("#yarnResult");

function calculateYarnCost() {
  const price = Number(yarnPriceInput.value);
  const count = Number(yarnCountInput.value);

  if (!price || !count) {
    yarnResult.textContent = "입력값을 넣으면 예상 총 비용이 여기에 표시됩니다.";
    return;
  }

  const total = price * count;
  yarnResult.textContent = `예상 총 비용은 약 ${total.toLocaleString()}원입니다.`;
}

if (yarnPriceInput && yarnCountInput && yarnResult) {
  yarnPriceInput.addEventListener("input", calculateYarnCost);
  yarnCountInput.addEventListener("input", calculateYarnCost);
}

// ===== 즐겨찾기 =====
const favoriteButton = document.querySelector("#favoriteButton");

if (favoriteButton) {
  favoriteButton.addEventListener("click", () => {
    favoriteButton.classList.toggle("active");
    favoriteButton.textContent = favoriteButton.classList.contains("active") ? "★" : "☆";
  });
}

// ===== 모바일 자 =====
const ruler = document.querySelector("#screenRuler");
const cmBtn = document.querySelector("#cmBtn");
const inchBtn = document.querySelector("#inchBtn");
const rotateRulerBtn = document.querySelector("#rotateRulerBtn");
const fullscreenBtn = document.querySelector("#fullscreenBtn");
const calibrationSlider = document.querySelector("#calibrationSlider");
const creditCardGuide = document.querySelector("#creditCardGuide");
const rulerStatus = document.querySelector("#rulerStatus");

const rulerLengthInput = document.querySelector("#rulerLengthInput");
const applyRulerLengthBtn = document.querySelector("#applyRulerLengthBtn");

let rulerLength = Number(localStorage.getItem("kintlog_ruler_length")) || 30;

let rulerUnit = "cm";
let rulerDirection = "horizontal";

// 기본값: 브라우저 CSS 기준 1cm ≈ 37.8px
let pxPerCm = Number(localStorage.getItem("kintlog_px_per_cm")) || 37.8;

function saveRulerCalibration() {
  localStorage.setItem("kintlog_px_per_cm", String(pxPerCm));
}

function updateCalibrationUI() {
  if (calibrationSlider) {
    calibrationSlider.value = pxPerCm;
  }

  if (creditCardGuide) {
    creditCardGuide.style.width = `${8.56 * pxPerCm}px`;
  }

  if (rulerStatus) {
    rulerStatus.textContent = `현재 보정값: 1cm = ${pxPerCm.toFixed(2)}px / 신용카드 가로폭 = ${(8.56 * pxPerCm).toFixed(0)}px`;
  }
}

if (rulerLengthInput && applyRulerLengthBtn) {
  rulerLengthInput.value = rulerLength;

  applyRulerLengthBtn.addEventListener("click", () => {
    const value = Number(rulerLengthInput.value);

    if (!value || value < 1) {
      alert("1cm 이상 입력해주세요.");
      return;
    }

    if (value > 100) {
      alert("최대 100cm까지만 설정할 수 있어요.");
      rulerLengthInput.value = 100;
      rulerLength = 100;
    } else {
      rulerLength = value;
    }

    localStorage.setItem("kintlog_ruler_length", String(rulerLength));
    renderRuler();
  });
}

function renderRuler() {
  if (!ruler) return;

  ruler.innerHTML = "";
  ruler.className = `screen-ruler ${rulerDirection}`;

  const maxMainUnit = rulerUnit === "cm" ? rulerLength : Math.round(rulerLength / 2.54);
  const pxPerMainUnit = rulerUnit === "cm" ? pxPerCm : pxPerCm * 2.54;
  const totalLength = maxMainUnit * pxPerMainUnit;

  if (rulerDirection === "horizontal") {
    ruler.style.width = `${totalLength}px`;
    ruler.style.height = "150px";
  } else {
    ruler.style.width = "150px";
    ruler.style.height = `${totalLength}px`;
  }

  for (let i = 0; i <= maxMainUnit * 10; i++) {
    const tick = document.createElement("div");
    tick.classList.add("ruler-tick");

    const position = (i / 10) * pxPerMainUnit;

    if (rulerDirection === "horizontal") {
      tick.style.left = `${position}px`;
    } else {
      tick.style.top = `${position}px`;
    }

    if (i % 10 === 0) {
      tick.classList.add("major");

      const label = document.createElement("span");
      label.textContent = i / 10;
      tick.appendChild(label);
    } else if (i % 5 === 0) {
      tick.classList.add("middle");
    } else {
      tick.classList.add("minor");
    }

    ruler.appendChild(tick);
  }

  updateCalibrationUI();
}

if (cmBtn && inchBtn) {
  cmBtn.addEventListener("click", () => {
    rulerUnit = "cm";
    cmBtn.classList.add("active");
    inchBtn.classList.remove("active");
    renderRuler();
  });

  inchBtn.addEventListener("click", () => {
    rulerUnit = "inch";
    inchBtn.classList.add("active");
    cmBtn.classList.remove("active");
    renderRuler();
  });
}

if (rotateRulerBtn) {
  rotateRulerBtn.addEventListener("click", () => {
    rulerDirection = rulerDirection === "horizontal" ? "vertical" : "horizontal";
    renderRuler();
  });
}

const rulerStage = document.querySelector(".ruler-stage");

if (fullscreenBtn && rulerStage) {
  fullscreenBtn.addEventListener("click", () => {
    rulerStage.requestFullscreen?.();
  });
}

document.addEventListener("fullscreenchange", () => {
  if (document.fullscreenElement === rulerStage) {
    rulerStage.classList.add("ruler-fullscreen");
  } else if (rulerStage) {
    rulerStage.classList.remove("ruler-fullscreen");
  }

  renderRuler();
});

if (calibrationSlider) {
  calibrationSlider.min = 20;
  calibrationSlider.max = 140;
  calibrationSlider.step = 0.1;
  calibrationSlider.value = pxPerCm;

  calibrationSlider.addEventListener("input", () => {
    pxPerCm = Number(calibrationSlider.value);
    saveRulerCalibration();
    renderRuler();
  });
}

renderRuler();