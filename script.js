// ===== 공통: 설정 적용 =====
function applyKintLogSettings() {
  const darkMode = localStorage.getItem("kintlog_dark_mode") === "true";
  const fontSize = localStorage.getItem("kintlog_font_size") || "normal";

  document.body.classList.toggle("dark-mode", darkMode);

  document.body.classList.remove("font-large", "font-xlarge");

  if (fontSize === "large") {
    document.body.classList.add("font-large");
  }

  if (fontSize === "xlarge") {
    document.body.classList.add("font-xlarge");
  }
}

applyKintLogSettings();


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

// ===== 실 보관함 =====
const openYarnFormBtn = document.querySelector("#openYarnFormBtn");
const closeYarnFormBtn = document.querySelector("#closeYarnFormBtn");
const yarnForm = document.querySelector("#yarnForm");
const yarnCardContainer = document.querySelector("#yarnCardContainer");
const yarnSearchInput = document.querySelector("#yarnSearchInput");
const yarnSearchBtn = document.querySelector("#yarnSearchBtn");

const totalYarnTypes = document.querySelector("#totalYarnTypes");
const totalYarnBalls = document.querySelector("#totalYarnBalls");
const favoriteYarnList = document.querySelector("#favoriteYarnList");
const shapeFilterRow = document.querySelector("#shapeFilterRow");
const categoryFilterRow = document.querySelector("#categoryFilterRow");
const weightFilterRow = document.querySelector("#weightFilterRow");

let editingYarnId = null;
let currentShapeFilter = "all";
let currentCategoryFilter = "all";
let currentWeightFilter = "all";
let currentYarnSearch = "";

let yarnStorage = JSON.parse(localStorage.getItem("kintlog_yarns")) || [
  {
    id: Date.now() + 1,
    name: "로즈 핑크 메리노",
    brand: "Sandnes Garn",
    color: "Rose Pink",
    amount: 5,
    weight: "DK",
    gauge: "20코 28단 / 10cm",
    needle: "3.5mm ~ 4.0mm",
    shapeTag: "볼실",
    seasonTag: "겨울용",
    memo: "가디건용으로 보관 중",
    favorite: true
  }
];

function saveYarns() {
  localStorage.setItem("kintlog_yarns", JSON.stringify(yarnStorage));
}

function getFilteredYarns() {
  return yarnStorage
    .filter((yarn) => {
      const shapeMatch =
        currentShapeFilter === "all" ||
        yarn.shapeTag === currentShapeFilter;

      const categoryMatch =
        currentCategoryFilter === "all" ||
        yarn.seasonTag === currentCategoryFilter;

      const weightMatch =
        currentWeightFilter === "all" ||
        yarn.weight === currentWeightFilter;

      const keyword = currentYarnSearch.toLowerCase();

      const searchTarget = [
        yarn.name,
        yarn.brand,
        yarn.color,
        yarn.amount,
        yarn.weight,
        yarn.gauge,
        yarn.needle,
        yarn.shapeTag,
        yarn.seasonTag,
        yarn.memo
      ]
        .join(" ")
        .toLowerCase();

      const searchMatch =
        keyword === "" || searchTarget.includes(keyword);

      return shapeMatch && categoryMatch && weightMatch && searchMatch;
    })
    .sort((a, b) => {
      if (a.favorite === b.favorite) return 0;
      return a.favorite ? -1 : 1;
    });
}

function renderYarns() {
  if (!yarnCardContainer) return;

  yarnCardContainer.innerHTML = "";
  renderYarnFilters();

  const filteredYarns = getFilteredYarns();

  if (filteredYarns.length === 0) {
    yarnCardContainer.innerHTML = `<p class="empty-text">조건에 맞는 실이 없어요.</p>`;
    renderYarnSummary();
    return;
  }

  filteredYarns.forEach((yarn) => {
    const card = document.createElement("div");
    card.className = "tool-card yarn-storage-card";

    card.innerHTML = `
      <div class="yarn-card-actions">
        <button class="yarn-edit-btn" data-id="${yarn.id}">수정</button>
        <button class="yarn-delete-btn" data-id="${yarn.id}">삭제</button>
        <button class="yarn-star-btn ${yarn.favorite ? "active" : ""}" data-id="${yarn.id}">
          ${yarn.favorite ? "★" : "☆"}
        </button>
      </div>

      <div class="yarn-card-main">
        <div class="tool-icon">🧶</div>

        <div class="yarn-card-info">
          <h3>${yarn.name}</h3>
          <p>브랜드: ${yarn.brand}</p>
          <p>색상: ${yarn.color}</p>
          <p>수량: ${yarn.amount}볼</p>
          <p>내 게이지: ${yarn.gauge || "미입력"}</p>
          <p>권장 바늘: ${yarn.needle || "미입력"}</p>
        </div>
      </div>

      <div class="yarn-tag-row">
        <span class="yarn-tag weight-tag">${yarn.weight || "굵기 미지정"}</span>
        <span class="yarn-tag shape-tag">${yarn.shapeTag || "형태 미지정"}</span>
        <span class="yarn-tag season-tag">${yarn.seasonTag || "분류 미지정"}</span>
      </div>
      <p>메모: ${yarn.memo || "없음"}</p>
    `;

    yarnCardContainer.appendChild(card);
  });

  renderYarnSummary();
}

function renderYarnSummary() {
  const totalTypes = yarnStorage.length;
  const totalBalls = yarnStorage.reduce((sum, yarn) => sum + Number(yarn.amount || 0), 0);
  const favorites = yarnStorage.filter((yarn) => yarn.favorite);

  if (totalYarnTypes) totalYarnTypes.textContent = `${totalTypes}종`;
  if (totalYarnBalls) totalYarnBalls.textContent = `${totalBalls}볼`;

  if (!favoriteYarnList) return;

  favoriteYarnList.innerHTML = "";

  if (favorites.length === 0) {
    favoriteYarnList.innerHTML = `<p class="empty-text">아직 즐겨찾기한 실이 없어요.</p>`;
    return;
  }

  favorites.forEach((yarn) => {
    favoriteYarnList.innerHTML += `
      <div class="overview-item">
        <div class="tool-icon">⭐</div>
        <div>
          <h3>${yarn.name}</h3>
          <p>${yarn.brand} · ${yarn.color}</p>
        </div>
      </div>
    `;
  });
}

function createFilterButton(type, value, activeValue) {
  const button = document.createElement("button");
  button.className = "filter-btn";
  button.dataset.filterType = type;
  button.dataset.filter = value;
  button.textContent = value === "all" ? "전체" : value;

  if (value === activeValue) {
    button.classList.add("active");
  }

  return button;
}

function renderYarnFilters() {
  if (!shapeFilterRow || !categoryFilterRow || !weightFilterRow) return;

  const shapeTags = [...new Set(yarnStorage.map((yarn) => yarn.shapeTag).filter(Boolean))];
  const categoryTags = [...new Set(yarnStorage.map((yarn) => yarn.seasonTag).filter(Boolean))];
  const weightTags = [...new Set(yarnStorage.map((yarn) => yarn.weight).filter(Boolean))];

  shapeFilterRow.innerHTML = `<span class="filter-label">실 형태</span>`;
  categoryFilterRow.innerHTML = `<span class="filter-label">실 분류</span>`;
  weightFilterRow.innerHTML = `<span class="filter-label">실 굵기</span>`;

  shapeFilterRow.appendChild(createFilterButton("shape", "all", currentShapeFilter));
  categoryFilterRow.appendChild(createFilterButton("category", "all", currentCategoryFilter));
  weightFilterRow.appendChild(createFilterButton("weight", "all", currentWeightFilter));

  shapeTags.forEach((tag) => {
    shapeFilterRow.appendChild(createFilterButton("shape", tag, currentShapeFilter));
  });

  categoryTags.forEach((tag) => {
    categoryFilterRow.appendChild(createFilterButton("category", tag, currentCategoryFilter));
  });

  weightTags.forEach((tag) => {
    weightFilterRow.appendChild(createFilterButton("weight", tag, currentWeightFilter));
  });
}

function resetYarnForm() {
  editingYarnId = null;
  yarnForm.reset();
  yarnForm.classList.add("hidden");

  const submitBtn = yarnForm.querySelector(".form-save-btn");
  if (submitBtn) submitBtn.textContent = "저장하기";
}

function fillYarnForm(yarn) {
  document.querySelector("#yarnName").value = yarn.name;
  document.querySelector("#yarnBrand").value = yarn.brand;
  document.querySelector("#yarnColor").value = yarn.color;
  document.querySelector("#yarnAmount").value = yarn.amount;
  document.querySelector("#yarnWeight").value = yarn.weight || "";
  document.querySelector("#yarnGauge").value = yarn.gauge || "";
  document.querySelector("#yarnNeedle").value = yarn.needle || "";
  document.querySelector("#yarnShapeTag").value = yarn.shapeTag || "";
  document.querySelector("#yarnSeasonTag").value = yarn.seasonTag || "";
  document.querySelector("#yarnMemo").value = yarn.memo || "";
}

if (openYarnFormBtn && yarnForm) {
  openYarnFormBtn.addEventListener("click", () => {
    editingYarnId = null;
    yarnForm.reset();
    yarnForm.classList.remove("hidden");

    const submitBtn = yarnForm.querySelector(".form-save-btn");
    if (submitBtn) submitBtn.textContent = "저장하기";

    yarnForm.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (closeYarnFormBtn && yarnForm) {
  closeYarnFormBtn.addEventListener("click", resetYarnForm);
}

if (yarnForm) {
  yarnForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const yarnData = {
      id: editingYarnId || Date.now(),
      name: document.querySelector("#yarnName").value.trim(),
      brand: document.querySelector("#yarnBrand").value.trim(),
      color: document.querySelector("#yarnColor").value.trim(),
      amount: Number(document.querySelector("#yarnAmount").value),
      weight: document.querySelector("#yarnWeight").value.trim(),
      gauge: document.querySelector("#yarnGauge").value.trim(),
      needle: document.querySelector("#yarnNeedle").value.trim(),
      shapeTag: document.querySelector("#yarnShapeTag").value.trim(),
      seasonTag: document.querySelector("#yarnSeasonTag").value.trim(),
      memo: document.querySelector("#yarnMemo").value.trim(),
      favorite: false
    };

    if (!yarnData.name || !yarnData.brand || !yarnData.color || !yarnData.amount) {
      alert("실 이름, 브랜드, 색상, 수량은 꼭 입력해주세요.");
      return;
    }

    if (editingYarnId) {
      yarnStorage = yarnStorage.map((yarn) => {
        if (yarn.id === editingYarnId) {
          return {
            ...yarnData,
            favorite: yarn.favorite
          };
        }
        return yarn;
      });
    } else {
      yarnStorage.push(yarnData);
    }

    saveYarns();
    renderYarns();
    resetYarnForm();
  });
}

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("yarn-star-btn")) {
    const id = Number(event.target.dataset.id);

    yarnStorage = yarnStorage.map((yarn) => {
      if (yarn.id === id) {
        return { ...yarn, favorite: !yarn.favorite };
      }
      return yarn;
    });

    saveYarns();
    renderYarns();
  }

  if (event.target.classList.contains("yarn-delete-btn")) {
    const id = Number(event.target.dataset.id);

    const ok = confirm("이 실을 삭제할까요?");
    if (!ok) return;

    yarnStorage = yarnStorage.filter((yarn) => yarn.id !== id);
    saveYarns();
    renderYarns();
  }

  if (event.target.classList.contains("yarn-edit-btn")) {
    const id = Number(event.target.dataset.id);
    const yarn = yarnStorage.find((item) => item.id === id);

    if (!yarn || !yarnForm) return;

    editingYarnId = id;
    fillYarnForm(yarn);
    yarnForm.classList.remove("hidden");

    const submitBtn = yarnForm.querySelector(".form-save-btn");
    if (submitBtn) submitBtn.textContent = "수정 저장";

    yarnForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.classList.contains("filter-btn")) return;

  const type = event.target.dataset.filterType;
  const value = event.target.dataset.filter;

  if (type === "shape") {
    currentShapeFilter = value;
  }

  if (type === "category") {
    currentCategoryFilter = value;
  }

  if (type === "weight") {
    currentWeightFilter = value;
  }

  renderYarns();
});
if (yarnSearchInput) {
  yarnSearchInput.addEventListener("input", () => {
    currentYarnSearch = yarnSearchInput.value.trim();
    renderYarns();
  });
}

if (yarnSearchBtn && yarnSearchInput) {
  yarnSearchBtn.addEventListener("click", () => {
    currentYarnSearch = yarnSearchInput.value.trim();
    renderYarns();
    yarnSearchInput.focus();
  });
}
renderYarns();

// ===== 바늘 보관함 =====
const openNeedleFormBtn = document.querySelector("#openNeedleFormBtn");
const closeNeedleFormBtn = document.querySelector("#closeNeedleFormBtn");
const needleForm = document.querySelector("#needleForm");
const needleCardContainer = document.querySelector("#needleCardContainer");
const needleSearchInput = document.querySelector("#needleSearchInput");
const needleSearchBtn = document.querySelector("#needleSearchBtn");

const totalNeedleTypes = document.querySelector("#totalNeedleTypes");
const totalNeedleSizes = document.querySelector("#totalNeedleSizes");
const favoriteNeedleList = document.querySelector("#favoriteNeedleList");

const needleTypeFilterRow = document.querySelector("#needleTypeFilterRow");
const needleSizeFilterRow = document.querySelector("#needleSizeFilterRow");
const needleMaterialFilterRow = document.querySelector("#needleMaterialFilterRow");
const needleLengthFilterRow = document.querySelector("#needleLengthFilterRow");
const needleBrandFilterRow = document.querySelector("#needleBrandFilterRow");

let editingNeedleId = null;
let currentNeedleTypeFilter = "all";
let currentNeedleSizeFilter = "all";
let currentNeedleMaterialFilter = "all";
let currentNeedleLengthFilter = "all";
let currentNeedleBrandFilter = "all";
let currentNeedleSearch = "";

let needleStorage = JSON.parse(localStorage.getItem("kintlog_needles")) || [
  {
    id: Date.now() + 1,
    name: "니트프로 진저 조립식",
    brand: "KnitPro",

    type: "조립식",
    size: "4.0mm",
    length: "13cm 팁",
    material: "나무",
    status: "보유중",
    memo: "가디건 뜰 때 자주 사용",
    favorite: true
  }
];

function saveNeedles() {
  localStorage.setItem("kintlog_needles", JSON.stringify(needleStorage));
}

function createNeedleFilterButton(type, value, activeValue) {
  const button = document.createElement("button");
  button.className = "filter-btn needle-filter-btn";
  button.dataset.filterType = type;
  button.dataset.filter = value;
  button.textContent = value === "all" ? "전체" : value;

  if (value === activeValue) button.classList.add("active");

  return button;
}

function renderNeedleFilters() {
  if (
    !needleTypeFilterRow ||
    !needleSizeFilterRow ||
    !needleMaterialFilterRow ||
    !needleLengthFilterRow ||
    !needleBrandFilterRow
  ) return;

  const types = [...new Set(needleStorage.map((needle) => needle.type).filter(Boolean))];
  const sizes = [...new Set(needleStorage.map((needle) => needle.size).filter(Boolean))];
  const materials = [...new Set(needleStorage.map((needle) => needle.material).filter(Boolean))];
  const lengths = [...new Set(needleStorage.map((needle) => needle.length).filter(Boolean))];
  const brands = [...new Set(needleStorage.map((needle) => needle.brand).filter(Boolean))];

  needleTypeFilterRow.innerHTML = `<span class="filter-label">바늘 종류</span>`;
  needleSizeFilterRow.innerHTML = `<span class="filter-label">바늘 호수</span>`;
  needleMaterialFilterRow.innerHTML = `<span class="filter-label">재질</span>`;
  needleLengthFilterRow.innerHTML = `<span class="filter-label">길이</span>`;
  needleBrandFilterRow.innerHTML = `<span class="filter-label">브랜드</span>`;

  needleTypeFilterRow.appendChild(createNeedleFilterButton("type", "all", currentNeedleTypeFilter));
  needleSizeFilterRow.appendChild(createNeedleFilterButton("size", "all", currentNeedleSizeFilter));
  needleMaterialFilterRow.appendChild(createNeedleFilterButton("material", "all", currentNeedleMaterialFilter));
  needleLengthFilterRow.appendChild(createNeedleFilterButton("length", "all", currentNeedleLengthFilter));
  needleBrandFilterRow.appendChild(createNeedleFilterButton("brand", "all", currentNeedleBrandFilter));

  types.forEach((type) => needleTypeFilterRow.appendChild(createNeedleFilterButton("type", type, currentNeedleTypeFilter)));
  sizes.forEach((size) => needleSizeFilterRow.appendChild(createNeedleFilterButton("size", size, currentNeedleSizeFilter)));
  materials.forEach((material) => needleMaterialFilterRow.appendChild(createNeedleFilterButton("material", material, currentNeedleMaterialFilter)));
  lengths.forEach((length) => needleLengthFilterRow.appendChild(createNeedleFilterButton("length", length, currentNeedleLengthFilter)));
  brands.forEach((brand) => needleBrandFilterRow.appendChild(createNeedleFilterButton("brand", brand, currentNeedleBrandFilter)));
}

function getFilteredNeedles() {
  return needleStorage
    .filter((needle) => {
      const typeMatch =
        currentNeedleTypeFilter === "all" || needle.type === currentNeedleTypeFilter;

      const sizeMatch =
        currentNeedleSizeFilter === "all" || needle.size === currentNeedleSizeFilter;

      const materialMatch =
        currentNeedleMaterialFilter === "all" || needle.material === currentNeedleMaterialFilter;

      const lengthMatch =
        currentNeedleLengthFilter === "all" || needle.length === currentNeedleLengthFilter;

      const brandMatch =
        currentNeedleBrandFilter === "all" || needle.brand === currentNeedleBrandFilter;

      const keyword = currentNeedleSearch.toLowerCase();

      const searchTarget = [
        needle.name,
        needle.brand,
        needle.type,
        needle.size,
        needle.length,
        needle.material,
        needle.status,
        needle.memo
      ]
        .join(" ")
        .toLowerCase();

      const searchMatch =
        keyword === "" || searchTarget.includes(keyword);

      return (
        typeMatch &&
        sizeMatch &&
        materialMatch &&
        lengthMatch &&
        brandMatch &&
        searchMatch
      );
    })
    .sort((a, b) => {
      if (a.favorite === b.favorite) return 0;
      return a.favorite ? -1 : 1;
    });
}

function renderNeedleSummary() {
  if (!totalNeedleTypes || !totalNeedleSizes || !favoriteNeedleList) return;

  const sizeCount = new Set(needleStorage.map((needle) => needle.size).filter(Boolean)).size;
  const favorites = needleStorage.filter((needle) => needle.favorite);

  totalNeedleTypes.textContent = `${needleStorage.length}개`;
  totalNeedleSizes.textContent = `${sizeCount}종`;

  favoriteNeedleList.innerHTML = "";

  if (favorites.length === 0) {
    favoriteNeedleList.innerHTML = `<p class="empty-text">아직 즐겨찾기한 바늘이 없어요.</p>`;
    return;
  }

  favorites.forEach((needle) => {
    favoriteNeedleList.innerHTML += `
      <div class="overview-item">
        <div class="tool-icon">⭐</div>
        <div>
          <h3>${needle.name}</h3>
          <p>${needle.type} · ${needle.size} · ${needle.material}</p>
        </div>
      </div>
    `;
  });
}

function renderNeedles() {
  if (!needleCardContainer) return;

  needleCardContainer.innerHTML = "";
  renderNeedleFilters();

  const filteredNeedles = getFilteredNeedles();

  if (filteredNeedles.length === 0) {
    needleCardContainer.innerHTML = `<p class="empty-text">조건에 맞는 바늘이 없어요.</p>`;
    renderNeedleSummary();
    return;
  }

  filteredNeedles.forEach((needle) => {
    const card = document.createElement("div");
    card.className = "tool-card needle-storage-card";

    card.innerHTML = `
      <div class="yarn-card-actions">
        <button class="needle-edit-btn" data-id="${needle.id}">수정</button>
        <button class="needle-delete-btn" data-id="${needle.id}">삭제</button>
        <button class="needle-star-btn ${needle.favorite ? "active" : ""}" data-id="${needle.id}">
          ${needle.favorite ? "★" : "☆"}
        </button>
      </div>

      <div class="yarn-card-main">
        <div class="tool-icon">🥢</div>

        <div class="yarn-card-info">
          <h3>${needle.name}</h3>
          <p>종류: ${needle.type || "미입력"}</p>
          <p>브랜드: ${needle.brand || "미입력"}</p>
          <p>호수: ${needle.size || "미입력"}</p>
          <p>길이: ${needle.length || "미입력"}</p>
          <p>재질: ${needle.material || "미입력"}</p>
          <p>상태: ${needle.status || "미입력"}</p>
        </div>
      </div>

      <div class="yarn-tag-row">
        <span class="yarn-tag weight-tag">${needle.size || "호수 미지정"}</span>
        <span class="yarn-tag shape-tag">${needle.type || "종류 미지정"}</span>
        <span class="yarn-tag season-tag">${needle.material || "재질 미지정"}</span>
        <span class="yarn-tag weight-tag">${needle.length || "길이 미지정"}</span>
        <span class="yarn-tag shape-tag">${needle.brand || "브랜드 미지정"}</span>
      </div>

      <p>메모: ${needle.memo || "없음"}</p>
    `;

    needleCardContainer.appendChild(card);
  });

  renderNeedleSummary();
}

function resetNeedleForm() {
  editingNeedleId = null;
  needleForm.reset();
  needleForm.classList.add("hidden");

  const submitBtn = needleForm.querySelector(".form-save-btn");
  if (submitBtn) submitBtn.textContent = "저장하기";
}

function fillNeedleForm(needle) {
  document.querySelector("#needleName").value = needle.name;
  document.querySelector("#needleBrand").value = needle.brand || "";
  document.querySelector("#needleType").value = needle.type || "";
  document.querySelector("#needleSize").value = needle.size || "";
  document.querySelector("#needleLength").value = needle.length || "";
  document.querySelector("#needleMaterial").value = needle.material || "";
  document.querySelector("#needleStatus").value = needle.status || "";
  document.querySelector("#needleMemo").value = needle.memo || "";
}

if (openNeedleFormBtn && needleForm) {
  openNeedleFormBtn.addEventListener("click", () => {
    editingNeedleId = null;
    needleForm.reset();
    needleForm.classList.remove("hidden");

    const submitBtn = needleForm.querySelector(".form-save-btn");
    if (submitBtn) submitBtn.textContent = "저장하기";

    needleForm.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (closeNeedleFormBtn && needleForm) {
  closeNeedleFormBtn.addEventListener("click", resetNeedleForm);
}

if (needleForm) {
  needleForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const needleData = {
      id: editingNeedleId || Date.now(),
      name: document.querySelector("#needleName").value.trim(),
      brand: document.querySelector("#needleBrand").value.trim(),
      type: document.querySelector("#needleType").value.trim(),
      size: document.querySelector("#needleSize").value.trim(),
      length: document.querySelector("#needleLength").value.trim(),
      material: document.querySelector("#needleMaterial").value.trim(),
      status: document.querySelector("#needleStatus").value.trim(),
      memo: document.querySelector("#needleMemo").value.trim(),
      favorite: false
    };

    if (!needleData.name || !needleData.type || !needleData.size) {
      alert("바늘 이름, 종류, 호수는 꼭 입력해주세요.");
      return;
    }

    if (editingNeedleId) {
      needleStorage = needleStorage.map((needle) => {
        if (needle.id === editingNeedleId) {
          return {
            ...needleData,
            favorite: needle.favorite
          };
        }
        return needle;
      });
    } else {
      needleStorage.push(needleData);
    }

    saveNeedles();
    renderNeedles();
    resetNeedleForm();
  });
}

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("needle-star-btn")) {
    const id = Number(event.target.dataset.id);

    needleStorage = needleStorage.map((needle) => {
      if (needle.id === id) {
        return { ...needle, favorite: !needle.favorite };
      }
      return needle;
    });

    saveNeedles();
    renderNeedles();
  }

  if (event.target.classList.contains("needle-delete-btn")) {
    const id = Number(event.target.dataset.id);
    const ok = confirm("이 바늘을 삭제할까요?");
    if (!ok) return;

    needleStorage = needleStorage.filter((needle) => needle.id !== id);
    saveNeedles();
    renderNeedles();
  }

  if (event.target.classList.contains("needle-edit-btn")) {
    const id = Number(event.target.dataset.id);
    const needle = needleStorage.find((item) => item.id === id);

    if (!needle || !needleForm) return;

    editingNeedleId = id;
    fillNeedleForm(needle);
    needleForm.classList.remove("hidden");

    const submitBtn = needleForm.querySelector(".form-save-btn");
    if (submitBtn) submitBtn.textContent = "수정 저장";

    needleForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (event.target.classList.contains("needle-filter-btn")) {
    const type = event.target.dataset.filterType;
    const value = event.target.dataset.filter;

    if (type === "type") currentNeedleTypeFilter = value;
    if (type === "size") currentNeedleSizeFilter = value;
    if (type === "material") currentNeedleMaterialFilter = value;
    if (type === "length") currentNeedleLengthFilter = value;
    if (type === "brand") currentNeedleBrandFilter = value;
    renderNeedles();
  }
});
if (needleSearchInput) {
  needleSearchInput.addEventListener("input", () => {
    currentNeedleSearch = needleSearchInput.value.trim();
    renderNeedles();
  });
}

if (needleSearchBtn && needleSearchInput) {
  needleSearchBtn.addEventListener("click", () => {
    currentNeedleSearch = needleSearchInput.value.trim();
    renderNeedles();
    needleSearchInput.focus();
  });
}

renderNeedles();

// ===== 메인 페이지: 즐겨찾는 실 연동 =====
const mainFavoriteYarnList = document.querySelector("#mainFavoriteYarnList");

function renderMainFavoriteYarns() {
  if (!mainFavoriteYarnList) return;

  const savedYarns = JSON.parse(localStorage.getItem("kintlog_yarns")) || [];
  const favoriteYarns = savedYarns.filter((yarn) => yarn.favorite);

  mainFavoriteYarnList.innerHTML = "";

  if (favoriteYarns.length === 0) {
    mainFavoriteYarnList.innerHTML = `
      <p class="empty-text">아직 즐겨찾기한 실이 없어요.</p>
    `;
    return;
  }

  favoriteYarns.forEach((yarn) => {
    mainFavoriteYarnList.innerHTML += `
      <div class="yarn-item" onclick="location.href='KintLog_yarn.html'">
        <div class="yarn-icon">🧶</div>
        <div>
          <h3>${yarn.name}</h3>
          <p>${yarn.brand || "브랜드 미입력"} · ${yarn.color || "색상 미입력"}</p>
        </div>
      </div>
    `;
  });
}

renderMainFavoriteYarns();

// ===== 공통: 최근 사용 도구 기록 =====
const TOOL_INFO = {
  gauge: {
    title: "게이지 계산기",
    icon: "🧮",
    url: "KintLog_calculator.html"
  },
  yarnCost: {
    title: "실 소요량 계산기",
    icon: "🧶",
    url: "KintLog_calculator.html"
  },
  ruler: {
    title: "모바일 줄자",
    icon: "📏",
    url: "KintLog_ruler.html"
  },
  map: {
    title: "뜨개방 지도",
    icon: "🗺️",
    url: "KintLog_map.html"
  }
};

function getRecentTools() {
  return JSON.parse(localStorage.getItem("kintlog_recent_tools")) || [];
}

function saveRecentTools(tools) {
  localStorage.setItem("kintlog_recent_tools", JSON.stringify(tools));
}

function recordToolUse(toolId) {
  const tool = TOOL_INFO[toolId];
  if (!tool) return;

  const recentTools = getRecentTools().filter((item) => item.id !== toolId);

  recentTools.unshift({
    id: toolId,
    title: tool.title,
    icon: tool.icon,
    url: tool.url,
    usedAt: Date.now()
  });

  saveRecentTools(recentTools.slice(0, 5));
}

function openTool(toolId) {
  const tool = TOOL_INFO[toolId];
  if (!tool) return;

  recordToolUse(toolId);
  location.href = tool.url;
}

function formatUsedTime(usedAt) {
  const diffMs = Date.now() - usedAt;
  const diffMinutes = Math.floor(diffMs / 1000 / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 20) return "방금";
  if (diffMinutes < 60) return "1시간 이내";
  if (diffHours < 24) return `${diffHours}시간 전`;
  return `${diffDays}일 전`;
}

const mainRecentToolList = document.querySelector("#mainRecentToolList");

function renderMainRecentTools() {
  if (!mainRecentToolList) return;

  const recentTools = getRecentTools();

  mainRecentToolList.innerHTML = "";

  if (recentTools.length === 0) {
    mainRecentToolList.innerHTML = `<p class="empty-text">아직 사용한 도구가 없어요.</p>`;
    return;
  }

  recentTools.forEach((tool) => {
    mainRecentToolList.innerHTML += `
      <div class="recent-item" onclick="openTool('${tool.id}')">
        <div class="tool-icon">${tool.icon}</div>
        <div>
          <h3>${tool.title}</h3>
          <p class="last-used-time">${formatUsedTime(tool.usedAt)}</p>
        </div>
      </div>
    `;
  });
}

renderMainRecentTools();

// ===== 도구 페이지: 최근 사용 도구 연동 =====
const toolsRecentToolList = document.querySelector("#toolsRecentToolList");

function renderToolsRecentTools() {
  if (!toolsRecentToolList) return;

  const recentTools = getRecentTools()
    .filter((tool) => tool.id !== "map");

  toolsRecentToolList.innerHTML = "";

  if (recentTools.length === 0) {
    toolsRecentToolList.innerHTML = `<p class="empty-text">아직 사용한 도구가 없어요.</p>`;
    return;
  }

  recentTools.forEach((tool) => {
    toolsRecentToolList.innerHTML += `
      <div class="overview-item" onclick="openTool('${tool.id}')">
        <div class="tool-icon">${tool.icon}</div>
        <div>
          <h3>${tool.title}</h3>
          <p>${formatUsedTime(tool.usedAt)}</p>
        </div>
      </div>
    `;
  });
}

renderToolsRecentTools();

// ===== 뜨개방 지도 =====
let kintlogMap = null;
let kakaoPlaces = null;
let mapMarkers = [];
let mapInfoWindow = null;
let currentMapResults = [];

const mapSearchInput = document.querySelector("#mapSearchInput");
const mapSearchBtn = document.querySelector("#mapSearchBtn");
const nearbyYarnShopBtn = document.querySelector("#nearbyYarnShopBtn");
const showFavoriteShopBtn = document.querySelector("#showFavoriteShopBtn");
const mapResultList = document.querySelector("#mapResultList");
const kintlogMapContainer = document.querySelector("#kintlogMap");

function getFavoriteShops() {
  return JSON.parse(localStorage.getItem("kintlog_favorite_shops")) || [];
}

function saveFavoriteShops(shops) {
  localStorage.setItem("kintlog_favorite_shops", JSON.stringify(shops));
}

function isFavoriteShop(placeId) {
  return getFavoriteShops().some((shop) => shop.id === placeId);
}

function toggleFavoriteShop(place) {
  let favorites = getFavoriteShops();

  if (isFavoriteShop(place.id)) {
    favorites = favorites.filter((shop) => shop.id !== place.id);
  } else {
    favorites.push(place);
  }

  saveFavoriteShops(favorites);
  renderMapResults(currentMapResults);
}

function clearMapMarkers() {
  mapMarkers.forEach((marker) => marker.setMap(null));
  mapMarkers = [];
}

function moveMapToPlace(place) {
  if (!kintlogMap) return;

  const position = new kakao.maps.LatLng(place.y, place.x);
  kintlogMap.panTo(position);

  if (mapInfoWindow) {
    mapInfoWindow.close();
  }

  mapInfoWindow = new kakao.maps.InfoWindow({
    content: `
      <div style="padding:12px;font-size:14px;line-height:1.5;">
        <strong>${place.place_name}</strong><br>
        ${place.road_address_name || place.address_name || ""}
      </div>
    `
  });

  const marker = mapMarkers.find((item) => item.placeId === place.id);
  if (marker) {
    mapInfoWindow.open(kintlogMap, marker);
  }
}

function renderMapResults(places) {
  if (!mapResultList) return;

  mapResultList.innerHTML = "";

  if (!places || places.length === 0) {
    mapResultList.innerHTML = `<p class="empty-text">표시할 뜨개방이 없어요.</p>`;
    return;
  }

  places.forEach((place) => {
    const favorite = isFavoriteShop(place.id);

    const item = document.createElement("div");
    item.className = "map-place-item";

    item.innerHTML = `
      <h3>${place.place_name}</h3>
      <p>${place.road_address_name || place.address_name || "주소 정보 없음"}</p>
      <p>${place.phone || "전화번호 정보 없음"}</p>

      <div class="map-place-actions">
        <button class="map-favorite-btn" data-place-id="${place.id}">
          ${favorite ? "★ 즐겨찾기 해제" : "☆ 즐겨찾기"}
        </button>

        <button class="map-link-btn" data-url="${place.place_url || ""}">
          카카오맵에서 보기
        </button>
      </div>
    `;

    item.addEventListener("click", (event) => {
      if (event.target.tagName === "BUTTON") return;
      moveMapToPlace(place);
    });

    const favoriteBtn = item.querySelector(".map-favorite-btn");
    favoriteBtn.addEventListener("click", () => {
      toggleFavoriteShop(place);
    });

    const linkBtn = item.querySelector(".map-link-btn");
    linkBtn.addEventListener("click", () => {
      if (place.place_url) {
        window.open(place.place_url, "_blank");
      }
    });

    mapResultList.appendChild(item);
  });
}

function renderMapMarkers(places) {
  if (!kintlogMap) return;

  clearMapMarkers();

  const bounds = new kakao.maps.LatLngBounds();

  places.forEach((place) => {
    const position = new kakao.maps.LatLng(place.y, place.x);

    const marker = new kakao.maps.Marker({
      map: kintlogMap,
      position
    });

    marker.placeId = place.id;
    mapMarkers.push(marker);
    bounds.extend(position);

    kakao.maps.event.addListener(marker, "click", () => {
      moveMapToPlace(place);
    });
  });

  if (places.length > 0) {
    kintlogMap.setBounds(bounds);
  }
}

function searchYarnShops(keyword) {
  if (!kakaoPlaces || !keyword.trim()) return;

  kakaoPlaces.keywordSearch(keyword.trim(), (data, status) => {
    if (status === kakao.maps.services.Status.OK) {
      currentMapResults = data;
      renderMapMarkers(data);
      renderMapResults(data);
    } else {
      currentMapResults = [];
      clearMapMarkers();
      renderMapResults([]);
    }
  });
}
function searchNearbyYarnShops() {
  if (!navigator.geolocation) {
    alert("현재 위치 기능을 지원하지 않는 브라우저예요.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      const currentPosition = new kakao.maps.LatLng(lat, lng);

      kintlogMap.setCenter(currentPosition);
      kintlogMap.setLevel(4);

      kakaoPlaces.keywordSearch(
        "뜨개방",
        (data, status) => {
          if (status === kakao.maps.services.Status.OK) {
            currentMapResults = data;
            renderMapMarkers(data);
            renderMapResults(data);
          } else {
            currentMapResults = [];
            clearMapMarkers();
            renderMapResults([]);
          }
        },
        {
          location: currentPosition,
          radius: 5000
        }
      );
    },
    () => {
      alert("현재 위치를 가져올 수 없어요. 브라우저 위치 권한을 확인해주세요.");
    }
  );
}

function showFavoriteShopsOnly() {
  const favorites = getFavoriteShops();
  currentMapResults = favorites;
  renderMapMarkers(favorites);
  renderMapResults(favorites);
}

function initKintLogMap() {
  if (!kintlogMapContainer || typeof kakao === "undefined") return;

  const defaultCenter = new kakao.maps.LatLng(37.5665, 126.9780);

  kintlogMap = new kakao.maps.Map(kintlogMapContainer, {
    center: defaultCenter,
    level: 5
  });

  kakaoPlaces = new kakao.maps.services.Places();

  if (mapResultList) {
    mapResultList.innerHTML = `<p class="empty-text">검색어를 입력하거나 내 주변 버튼을 눌러보세요.</p>`;
  }
}

if (kintlogMapContainer && typeof kakao !== "undefined") {
  kakao.maps.load(initKintLogMap);
}

if (mapSearchBtn && mapSearchInput) {
  mapSearchBtn.addEventListener("click", () => {
    searchYarnShops(mapSearchInput.value);
  });
}

if (mapSearchInput) {
  mapSearchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      searchYarnShops(mapSearchInput.value);
    }
  });
}

if (nearbyYarnShopBtn) {
  nearbyYarnShopBtn.addEventListener("click", searchNearbyYarnShops);
}

if (showFavoriteShopBtn) {
  showFavoriteShopBtn.addEventListener("click", showFavoriteShopsOnly);
}

// ===== 설정 페이지 =====
const darkModeToggle = document.querySelector("#darkModeToggle");
const fontSizeButtons = document.querySelectorAll(".setting-option-btn[data-font-size]");

if (darkModeToggle) {
  const savedDarkMode = localStorage.getItem("kintlog_dark_mode") === "true";
  darkModeToggle.checked = savedDarkMode;

  darkModeToggle.addEventListener("change", () => {
    localStorage.setItem("kintlog_dark_mode", String(darkModeToggle.checked));
    applyKintLogSettings();
  });
}

if (fontSizeButtons.length > 0) {
  const savedFontSize = localStorage.getItem("kintlog_font_size") || "normal";

  fontSizeButtons.forEach((button) => {
    if (button.dataset.fontSize === savedFontSize) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      const selectedSize = button.dataset.fontSize;

      localStorage.setItem("kintlog_font_size", selectedSize);

      fontSizeButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      applyKintLogSettings();
    });
  });
}