const reserveForm = document.querySelector("[data-reserve-form]");
const reserveStatus = document.querySelector("[data-reserve-status]");
const reserveDateOptions = document.querySelector("[data-date-options]");
const reserveTimeOptions = document.querySelector("[data-time-options]");
const reserveTimeHelp = document.querySelector("[data-time-help]");
const menuButton = document.querySelector(".menu-button");
const closeButton = document.querySelector(".close-button");
const globalMenu = document.querySelector("#globalMenu");
const menuLinks = document.querySelectorAll(".global-menu a");
const revealSections = document.querySelectorAll(".reveal");
const motionItems = document.querySelectorAll("[data-motion-item]");
const hero = document.querySelector(".hero");
const motionList = document.querySelector(".motion-list");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const menuTabButtons = document.querySelectorAll("[data-menu-tab]");
const menuPanels = document.querySelectorAll("[data-menu-panel]");
const courseCards = document.querySelectorAll(".course-card");
const courseDetailButtons = document.querySelectorAll(".course-detail-button");
const courseModal = document.querySelector("#courseModal");
const courseModalImage = document.querySelector("#courseModalImage");
const courseModalImageFrame = document.querySelector(".course-modal__photo");
const courseModalTitle = document.querySelector("#courseModalTitle");
const courseModalMeta = document.querySelector("#courseModalMeta");
const courseModalDescription = document.querySelector("#courseModalDescription");
const courseModalSections = document.querySelector("#courseModalSections");
const courseModalCloseButtons = document.querySelectorAll("[data-course-modal-close]");

let lastFocusedElement = null;

// コース内容を変更する場合は、この配列の中身を編集してください。
const courses = [
  {
    id: "lunch-message",
    image: "course-lunch-message.jpg",
    title: "平日ランチ限定 メッセージプレート付きランチセット",
    price: "2,200円(税込)",
    items: "3品",
    people: "2名限定",
    description:
      "乾杯スパークリングワイン、選べるランチプレート、メッセージプレートが付いた平日ランチ限定のお祝いセット。",
    sections: [
      {
        title: "内容",
        items: ["乾杯スパークリングワイン", "選べるランチプレート", "メッセージプレート"],
      },
      {
        title: "選べるランチ",
        items: [
          "ローストビーフプレート",
          "温玉のせタコライス",
          "+300円でふわふわオムレツ付きクロックカレーに変更可能",
        ],
      },
      {
        title: "補足",
        items: [
          "ミモザ / マンゴーベリーニ / 各種ソフトドリンクに変更可能",
          "予約時にメッセージ内容と希望ランチを記載",
        ],
      },
    ],
    conditions: [
      ["予約可能時間", "11:30〜16:00"],
      ["予約可能曜日", "月〜金"],
      ["滞在可能時間", "2時間"],
      ["予約締切", "来店日の前日22時まで"],
    ],
  },
  {
    id: "anniversary",
    image: "course-anniversary.jpg",
    title: "Anniversaryコース",
    price: "3,580円(税込)",
    items: "7品",
    people: "2〜14名",
    description:
      "メッセージプレート、乾杯ドリンク、選べるタパス、選べるメインを含む記念日向けコース。",
    sections: [
      {
        title: "内容",
        items: [
          "乾杯ドリンク",
          "本日の前菜2種盛り合わせ",
          "自家製ドレッシングのMIXサラダ",
          "選べるタパス",
          "特製ローストビーフ 飴色玉ねぎソース",
          "選べるメイン",
          "メッセージプレート",
        ],
      },
      {
        title: "選べるタパス",
        items: [
          "海老とヤングコーンのアヒージョ",
          "帆立とキノコのアヒージョ",
          "甘エビとアボカドのタルタル",
        ],
      },
      {
        title: "選べるメイン",
        items: [
          "トマトカルボナーラリゾット",
          "4種のチーズリゾット",
          "渡り蟹のトマトクリームパスタ",
          "いわしとカラスミのペペロンチーノ",
        ],
      },
      {
        title: "オプション",
        items: [
          "2時間飲み放題をコース限定価格1,000円で追加可能",
          "+500円でBBQスペアリブ追加",
          "+500円で選べる締めフロート追加",
          "+300円でミニデザート追加",
        ],
      },
    ],
    conditions: [
      ["予約可能時間", "17:00〜21:00"],
      ["予約可能曜日", "月〜日・祝日・祝前日"],
      ["滞在可能時間", "2時間"],
      ["予約締切", "来店日の当日21時まで"],
    ],
  },
  {
    id: "casual-drink",
    image: "course-casual-drink.jpg",
    title: "平日限定 3時間飲み放題カジュアルコース",
    price: "3,000円(税込)",
    items: "3品",
    people: "2〜14名",
    drink: "飲み放題あり",
    description:
      "3時間飲み放題に、7種類から2種類選べるタパスが付いた平日限定のカジュアルコース。",
    sections: [
      {
        title: "内容",
        items: ["3時間飲み放題", "選べるタパス2種"],
      },
      {
        title: "選べるタパス",
        items: [
          "特製ローストビーフ 飴色玉ねぎソース",
          "本日のタパス2種盛り合わせ",
          "海老とヤングコーンのアヒージョ",
          "帆立とキノコのアヒージョ",
          "甘エビとアボカドのタルタル",
          "フライドポテト",
          "スイートチリポテト",
        ],
      },
      {
        title: "オプション",
        items: [
          "+500円でプレミアム飲み放題",
          "+1,000円でゴージャス飲み放題",
          "+500円で特製ローストビーフまたはBBQスペアリブ追加",
          "+500円で選べる締めフロート追加",
          "+300円でミニデザート追加",
        ],
      },
    ],
    conditions: [
      ["予約可能時間", "17:00〜20:00"],
      ["予約可能曜日", "月〜木"],
      ["滞在可能時間", "3時間"],
      ["予約締切", "来店日の当日20時まで"],
    ],
  },
  {
    id: "roastbeef",
    image: "course-roastbeef.jpg",
    title: "大人気ローストビーフコース",
    price: "2,580円(税込)",
    items: "6品",
    people: "2〜14名",
    description:
      "人気No.1のローストビーフと、ピザ・リゾット・パスタから選べるメインを含むコース。",
    sections: [
      {
        title: "内容",
        items: [
          "本日の前菜2種盛り合わせ",
          "自家製ドレッシングのMIXサラダ",
          "フライドポテト",
          "特製ローストビーフ 飴色玉ねぎソース",
          "選べるメイン",
        ],
      },
      {
        title: "選べるメイン",
        items: [
          "マルゲリータ",
          "4種のチーズリゾット",
          "ほうれん草と貝柱のたらこリゾット",
          "いわしとカラスミのペペロンチーノ",
          "山椒香るトマトバジルパスタ",
        ],
      },
      {
        title: "オプション",
        items: [
          "2時間飲み放題をコース限定価格1,200円で追加可能",
          "+500円でBBQスペアリブ追加",
          "+500円で選べる締めフロート追加",
          "+300円でミニデザート追加",
          "メッセージプレート対応可能",
        ],
      },
    ],
    conditions: [
      ["予約可能時間", "17:00〜21:00"],
      ["予約可能曜日", "月〜日・祝日・祝前日"],
      ["滞在可能時間", "2時間"],
      ["予約締切", "来店日の当日21時まで"],
    ],
  },
  {
    id: "sparerib",
    image: "course-sparerib.jpg",
    title: "BBQスペアリブコース",
    price: "3,580円(税込)",
    items: "7品",
    people: "2〜14名",
    description: "BBQスペアリブに加え、タパス・ピザ・メインを選べる大満足コース。",
    sections: [
      {
        title: "内容",
        items: [
          "きのことベーコンのシーザーサラダ",
          "スイートチリポテト",
          "選べるタパス",
          "選べるピザ",
          "BBQスペアリブ",
          "選べるメイン",
        ],
      },
      {
        title: "選べるタパス",
        items: [
          "本日のタパス3種盛り合わせ",
          "海老とヤングコーンのアヒージョ",
          "帆立とキノコのアヒージョ",
          "甘エビとアボカドのタルタル",
        ],
      },
      {
        title: "選べるピザ",
        items: ["マルゲリータ", "ビスマルク"],
      },
      {
        title: "選べるメイン",
        items: [
          "トマトカルボナーラリゾット",
          "海の幸たっぷり魚介のリゾット",
          "渡り蟹のトマトクリームパスタ",
          "いわしとカラスミのペペロンチーノ",
        ],
      },
      {
        title: "補足",
        items: [
          "4名以上の予約で特製魚介のパエリアに変更可能",
          "メッセージプレート対応可能",
        ],
      },
      {
        title: "オプション",
        items: [
          "2時間飲み放題をコース限定価格1,200円で追加可能",
          "+500円でBBQスペアリブ追加",
          "+500円で選べる締めフロート追加",
          "+300円でミニデザート追加",
        ],
      },
    ],
    conditions: [
      ["予約可能時間", "17:00〜21:00"],
      ["予約可能曜日", "月〜日・祝日・祝前日"],
      ["滞在可能時間", "2時間"],
      ["予約締切", "来店日の当日21時まで"],
    ],
  },
  {
    id: "drinkfree",
    image: "course-drinkfree.jpg",
    title: "40種以上の2時間単品飲み放題",
    price: "1,500円(税込)",
    items: "",
    people: "2〜14名",
    drink: "飲み放題あり",
    description:
      "40種類以上のドリンクを2時間楽しめる単品飲み放題プラン。料理と一緒に利用しやすいプラン。",
    sections: [
      {
        title: "内容",
        items: ["ドリンク各種", "2時間飲み放題", "ラストオーダー90分"],
      },
      {
        title: "飲み放題メニュー例",
        items: [
          "金麦",
          "シャンディガフ",
          "ジントニック",
          "モスコミュール",
          "カシスオレンジ",
          "ファジーネーブル",
          "ハイボール",
          "赤ワイン",
          "白ワイン",
          "梅酒",
          "焼酎",
          "ソフトドリンク各種",
        ],
      },
    ],
    conditions: [
      ["予約可能時間", "17:00〜21:00"],
      ["予約可能曜日", "月〜日・祝日・祝前日"],
      ["滞在可能時間", "2時間"],
      ["予約締切", "来店日の当日21時まで"],
    ],
  },
];

function openMenu() {
  if (!globalMenu || !menuButton) return;

  globalMenu.classList.add("is-open");
  globalMenu.setAttribute("aria-hidden", "false");
  menuButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
}

function closeMenu() {
  if (!globalMenu || !menuButton) return;

  globalMenu.classList.remove("is-open");
  globalMenu.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function activateMenuTab(tabName) {
  menuTabButtons.forEach((button) => {
    const isActive = button.dataset.menuTab === tabName;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  menuPanels.forEach((panel) => {
    const isActive = panel.dataset.menuPanel === tabName;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });
}

function findCourse(courseId) {
  return courses.find((course) => course.id === courseId);
}

function createListSection(section) {
  const listItems = section.items.map((item) => `<li>${item}</li>`).join("");

  return `
    <section class="course-modal__section">
      <h3>${section.title}</h3>
      <ul>${listItems}</ul>
    </section>
  `;
}

function createConditionsSection(conditions) {
  const conditionItems = conditions
    .map(
      ([label, value]) => `
        <div>
          <dt>${label}</dt>
          <dd>${value}</dd>
        </div>
      `
    )
    .join("");

  return `
    <section class="course-modal__section">
      <h3>予約条件</h3>
      <dl>${conditionItems}</dl>
    </section>
  `;
}

function buildMetaText(course) {
  return [course.price, course.items, course.drink, course.people].filter(Boolean).join(" / ");
}

function openCourseModal(courseId) {
  const course = findCourse(courseId);
  if (!course || !courseModal) return;

  lastFocusedElement = document.activeElement;

  if (courseModalTitle) courseModalTitle.textContent = course.title;
  if (courseModalMeta) courseModalMeta.textContent = buildMetaText(course);
  if (courseModalDescription) courseModalDescription.textContent = course.description;

  if (courseModalSections) {
    courseModalSections.innerHTML = [
      ...course.sections.map(createListSection),
      createConditionsSection(course.conditions),
    ].join("");
  }

  if (courseModalImage && courseModalImageFrame) {
    courseModalImageFrame.classList.remove("is-missing");
    courseModalImage.alt = course.title;
    courseModalImage.src = course.image;
  }

  courseModal.classList.add("is-open");
  courseModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("course-modal-open");

  const closeControl = courseModal.querySelector("[data-course-modal-close]");
  if (closeControl) closeControl.focus();
}

function closeCourseModal() {
  if (!courseModal) return;

  courseModal.classList.remove("is-open");
  courseModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("course-modal-open");

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function markMissingImage(image) {
  const frame = image.closest("figure");
  if (frame) frame.classList.add("is-missing");
}

if (menuButton) {
  menuButton.addEventListener("click", openMenu);
}

if (closeButton) {
  closeButton.addEventListener("click", closeMenu);
}

menuLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

menuTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateMenuTab(button.dataset.menuTab);
  });
});

document.querySelectorAll(".course-card__photo img").forEach((image) => {
  image.addEventListener("error", () => markMissingImage(image));
});

if (courseModalImage) {
  courseModalImage.addEventListener("error", () => markMissingImage(courseModalImage));
}

courseCards.forEach((card) => {
  card.addEventListener("click", () => {
    openCourseModal(card.dataset.courseId);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;

    event.preventDefault();
    openCourseModal(card.dataset.courseId);
  });
});

courseDetailButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    openCourseModal(button.dataset.courseId);
  });
});

courseModalCloseButtons.forEach((button) => {
  button.addEventListener("click", closeCourseModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (courseModal && courseModal.classList.contains("is-open")) {
    closeCourseModal();
    return;
  }

  closeMenu();
});
// coupon.html の詳細内容を変更する場合は、この配列を編集してください。
const coupons = [
  {
    id: "private-party",
    title: "【早得・貸切】幹事様1名無料の貸切クーポン！",
    lead: "貸切パーティーを早めにご予約いただいた方へ。コース予約・貸切利用限定で、幹事様1名分を無料にできる特別なクーポンです。",
    offer: "幹事様1名無料",
    scenes: ["Private Party / 貸切", "Welcome Party / 歓送迎会", "Wedding After Party / 二次会", "Group Dinner / 飲み会"],
    terms: ["提示条件：予約時", "利用条件：他券・サービス併用不可", "要予約", "コース予約のみ", "貸切利用のみ"],
    url: "https://androll.owst.jp/coupons/186020805",
  },
  {
    id: "night-cafe",
    title: "【21時以降】夜カフェ歓迎クーポン♪ 季節のケーキ＋コーヒー/紅茶set",
    lead: "21時以降のゆっくりした夜カフェ利用に。季節のケーキとコーヒーまたは紅茶のセットを、少しお得に楽しめます。",
    offer: "1,100円 → 900円",
    scenes: ["Night Cafe / 夜カフェ", "Date / デート", "After Dinner / 食後", "Solo Cafe / ひとり時間"],
    terms: ["提示条件：予約時", "21時以降限定のクーポンです", "利用条件：21時以降限定", "内容は時期により変更となる場合があります"],
    url: "https://androll.owst.jp/coupons/202733341",
  },
  {
    id: "google-review",
    title: "【Google口コミ投稿画面提示で】メッセージプレート通常1,540円→0円に！",
    lead: "お会計前にGoogle口コミ投稿完了画面をご提示いただくと、メッセージ付きサプライズプレートを無料でご用意します。",
    offer: "メッセージプレート 1,540円 → 0円",
    scenes: ["Birthday / 誕生日", "Anniversary / 記念日", "Surprise / サプライズ", "Girls' Night / 女子会"],
    terms: ["提示条件：予約時＆会計時", "口コミ投稿完了画面の提示が必要です", "Google MAPにて写真付き投稿必須", "他券・サービス併用不可", "1組1回1枚", "2名様以上", "要予約"],
    url: "https://androll.owst.jp/coupons/202677382",
  },
  {
    id: "anniversary-plate",
    title: "【誕生日・記念日に】コースご利用のお客様限定 メッセージプレート特典",
    lead: "誕生日や記念日など、大切な日のご利用に。コースご利用のお客様限定で、メッセージ付きプレートを特別価格でご用意します。",
    offer: "メッセージプレート 1,540円 → 1,000円",
    scenes: ["Birthday / 誕生日", "Anniversary / 記念日", "Date / デート", "Girls' Night / 女子会"],
    terms: ["提示条件：予約時", "他券・サービス併用不可", "2名様以上", "お食事のみのコース利用時に限ります", "1組1回1枚", "ランチ不可"],
    url: "https://androll.owst.jp/coupons/121264381",
  },
  {
    id: "drink-discount",
    title: "コース料理ご予約で飲み放題2h 1,500円→1,200円",
    lead: "コース料理と一緒に楽しめる飲み放題を、コースご予約限定の特別価格で。Anniversaryコースはさらにお得に追加できます。",
    offer: "飲み放題2h 1,500円 → 1,200円 / Anniversaryコースは1,000円",
    scenes: ["Course Dinner / コース", "Party / パーティー", "Group Dinner / 飲み会", "After Party / 二次会"],
    terms: ["提示条件：予約時", "コースご注文の方", "要予約", "ランチ不可", "Anniversaryコースは1,000円で追加可能"],
    url: "https://androll.owst.jp/coupons/121264382",
  },
  {
    id: "float-discount",
    title: "【コースの締めにオススメ】選べる5種のフロートドリンク割引",
    lead: "コースの締めに楽しめる、見た目も華やかなフロートドリンク。食後の余韻にちょうどいい一杯を特別価格で。",
    offer: "通常850円 → 500円",
    scenes: ["Course Dinner / コース", "Dessert Time / デザート", "Girls' Night / 女子会", "Birthday / 誕生日"],
    terms: ["提示条件：予約時", "コースご注文の方", "要予約", "ランチ不可", "対象ドリンクは時期により変更となる場合があります"],
    url: "https://androll.owst.jp/coupons/207983702",
  },
  {
    id: "meat-discount",
    title: "【ワンコイン大人気肉料理】特製ローストビーフ / BBQスペアリブ割引",
    lead: "&ROLLの人気肉料理を、コース利用のお客様限定でワンコインに。ローストビーフまたはBBQスペアリブをお得に追加できます。",
    offer: "通常980円 → 500円",
    scenes: ["Course Dinner / コース", "Meat Dish / 肉料理", "Party / パーティー", "Group Dinner / 飲み会"],
    terms: ["提示条件：予約時", "利用条件：コース利用のみ", "対象メニューは特製ローストビーフまたはBBQスペアリブ", "他券・サービス併用不可"],
    url: "https://androll.owst.jp/coupons/213206759",
  },
];

function renderCouponDetailPage() {
  const couponTitle = document.querySelector("#couponTitle");
  const couponLead = document.querySelector("#couponLead");
  const couponOffer = document.querySelector("#couponOffer");
  const couponScenes = document.querySelector("#couponScenes");
  const couponTerms = document.querySelector("#couponTerms");
  const couponOfficialLink = document.querySelector("#couponOfficialLink");

  if (!couponTitle || !couponLead || !couponOffer || !couponScenes || !couponTerms) return;

  const params = new URLSearchParams(window.location.search);
  const couponId = params.get("coupon") || "anniversary-plate";
  const coupon = coupons.find((item) => item.id === couponId) || coupons[3];

  document.title = `${coupon.title} | &ROLL`;
  couponTitle.textContent = coupon.title;
  couponLead.textContent = coupon.lead;
  couponOffer.textContent = coupon.offer;

  couponScenes.innerHTML = "";
  coupon.scenes.forEach((scene) => {
    const sceneItem = document.createElement("span");
    sceneItem.textContent = scene;
    couponScenes.appendChild(sceneItem);
  });

  couponTerms.innerHTML = "";
  coupon.terms.forEach((term) => {
    const termItem = document.createElement("li");
    termItem.textContent = term;
    couponTerms.appendChild(termItem);
  });

  if (couponOfficialLink) {
    couponOfficialLink.href = coupon.url;
  }
}

renderCouponDetailPage();
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -20% 0px",
    }
  );

  revealSections.forEach((section) => {
    revealObserver.observe(section);
  });

  motionItems.forEach((item) => {
    revealObserver.observe(item);
  });
} else {
  revealSections.forEach((section) => {
    section.classList.add("is-visible");
  });

  motionItems.forEach((item) => {
    item.classList.add("is-visible");
  });
}

let ticking = false;

function updateScrollDepth() {
  ticking = false;

  if (reduceMotion) return;

  const scrollY = window.scrollY || window.pageYOffset;
  const viewportHeight = window.innerHeight || 1;

  if (hero) {
    const heroProgress = Math.min(Math.max(scrollY / viewportHeight, 0), 1);
    const heroShift = heroProgress * -18;
    const heroScale = 1 + heroProgress * 0.03;

    hero.style.setProperty("--hero-y", `${heroShift}px`);
    hero.style.setProperty("--hero-scale", heroScale.toFixed(3));
  }

  if (motionList) {
    const rect = motionList.getBoundingClientRect();
    const centerOffset = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
    const motionShift = Math.max(Math.min(centerOffset * 28, 18), -18);

    motionList.style.setProperty("--motion-shift", `${motionShift}px`);
  }
}

function requestScrollUpdate() {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(updateScrollDepth);
}

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", requestScrollUpdate);
requestScrollUpdate();
// 予約フォーム用の処理

// 祝日を追加・変更する場合は、この配列に YYYY-MM-DD 形式で追記してください。
const japaneseHolidays = [
  "2026-01-01",
  "2026-01-12",
  "2026-02-11",
  "2026-02-23",
  "2026-03-20",
  "2026-04-29",
  "2026-05-03",
  "2026-05-04",
  "2026-05-05",
  "2026-05-06",
  "2026-07-20",
  "2026-08-11",
  "2026-09-21",
  "2026-09-22",
  "2026-09-23",
  "2026-10-12",
  "2026-11-03",
  "2026-11-23",
  "2027-01-01",
  "2027-01-11",
  "2027-02-11",
  "2027-02-23",
  "2027-03-21",
  "2027-03-22",
  "2027-04-29",
  "2027-05-03",
  "2027-05-04",
  "2027-05-05",
  "2027-07-19",
  "2027-08-11",
  "2027-09-20",
  "2027-09-23",
  "2027-10-11",
  "2027-11-03",
  "2027-11-23",
];
// 店休日を追加する場合は、この配列に YYYY-MM-DD 形式で追記してください。
const closedDays = [
  "2026-01-01",
  "2027-01-01",
  "2028-01-01",
];

function padNumber(value) {
  return String(value).padStart(2, "0");
}

function formatDateValue(date) {
  return `${date.getFullYear()}-${padNumber(date.getMonth() + 1)}-${padNumber(date.getDate())}`;
}

function isWeekendOrHoliday(dateValue) {
  const date = new Date(`${dateValue}T00:00:00`);
  const day = date.getDay();

  return day === 0 || day === 6 || japaneseHolidays.includes(dateValue);
}
function isClosedDay(dateValue) {
  return closedDays.includes(dateValue);
}

function createTimeOptions(dateValue) {
  if (!reserveTimeOptions) return;

  const startMinutes = isWeekendOrHoliday(dateValue) ? 17 * 60 : 11 * 60 + 30;
  const endMinutes = 22 * 60;

  reserveTimeOptions.innerHTML = "";

  for (let minutes = startMinutes; minutes <= endMinutes; minutes += 15) {
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    const time = `${padNumber(hour)}:${padNumber(minute)}`;

    const label = document.createElement("label");
    const input = document.createElement("input");
    const card = document.createElement("span");
    const text = document.createElement("span");

    label.className = "time-choice";

    input.type = "radio";
    input.name = "time";
    input.value = time;
    input.required = true;

    text.className = "time-choice__label";
    text.textContent = time;

    card.appendChild(text);
    label.append(input, card);
    reserveTimeOptions.appendChild(label);
  }

  if (reserveTimeHelp) {
    reserveTimeHelp.textContent = isWeekendOrHoliday(dateValue)
      ? "土日祝日のため、17:00以降の時間のみ選択できます。"
      : "11:30〜22:00の間で15分おきに選択できます。";
  }
}

  let calendarMonthOffset = 0;
let selectedDateValue = "";

function createDateOptions() {
  if (!reserveDateOptions) return;

  const weekLabels = ["日", "月", "火", "水", "木", "金", "土"];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const calendarDate = new Date(today.getFullYear(), today.getMonth() + calendarMonthOffset, 1);
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  reserveDateOptions.innerHTML = "";

  const calendarHead = document.createElement("div");
  calendarHead.className = "calendar-head";

  const calendarTitle = document.createElement("div");
  calendarTitle.className = "calendar-title";

  const titleText = document.createElement("strong");
  titleText.textContent = `${year}.${padNumber(month + 1)}`;

  const titleSub = document.createElement("span");
  titleSub.textContent = "SELECT DATE";

  calendarTitle.append(titleText, titleSub);

  const calendarNav = document.createElement("div");
  calendarNav.className = "calendar-nav";

  const previousButton = document.createElement("button");
  previousButton.type = "button";
  previousButton.textContent = "←";
  previousButton.setAttribute("aria-label", "前の月へ");
  if (calendarMonthOffset === 0) previousButton.disabled = true;

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.textContent = "→";
  nextButton.setAttribute("aria-label", "次の月へ");

  calendarNav.append(previousButton, nextButton);
  calendarHead.append(calendarTitle, calendarNav);

  const calendarWeek = document.createElement("div");
  calendarWeek.className = "calendar-week";

  weekLabels.forEach((weekLabel) => {
    const weekItem = document.createElement("span");
    weekItem.textContent = weekLabel;
    calendarWeek.appendChild(weekItem);
  });

  const calendarGrid = document.createElement("div");
  calendarGrid.className = "calendar-grid";

  reserveDateOptions.append(calendarHead, calendarWeek, calendarGrid);

  for (let blank = 0; blank < firstDay; blank += 1) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "date-choice is-empty";
    calendarGrid.appendChild(emptyCell);
  }

  for (let day = 1; day <= lastDate; day += 1) {
    const date = new Date(year, month, day);
    const dateValue = formatDateValue(date);
    const isPastDate = date < today;
    const dinnerOnly = isWeekendOrHoliday(dateValue);

    const label = document.createElement("label");
    label.className = `date-choice${isPastDate ? " is-disabled" : ""}`;

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "date";
    input.value = dateValue;
    input.required = true;
    input.disabled = isPastDate;
    input.checked = selectedDateValue === dateValue;

    const card = document.createElement("span");

    const week = document.createElement("span");
    week.className = "date-choice__month";
    week.textContent = weekLabels[date.getDay()];

    const dayNumber = document.createElement("span");
    dayNumber.className = "date-choice__label";
    dayNumber.textContent = String(day);

    const note = document.createElement("span");
    note.className = "date-choice__note";
    note.textContent = dinnerOnly ? "DINNER ONLY" : "LUNCH / DINNER";

    card.append(week, dayNumber, note);
    label.append(input, card);

    input.addEventListener("change", () => {
      selectedDateValue = dateValue;
      createTimeOptions(dateValue);
    });

    calendarGrid.appendChild(label);
  }

  previousButton.addEventListener("click", () => {
    if (calendarMonthOffset === 0) return;
    calendarMonthOffset -= 1;
    createDateOptions();
  });

  nextButton.addEventListener("click", () => {
    calendarMonthOffset += 1;
    createDateOptions();
  });
}


createDateOptions();



if (reserveForm) {
  reserveForm.addEventListener("submit", (event) => {
    const action = reserveForm.getAttribute("action");

    if (!reserveForm.querySelector('input[name="date"]:checked')) {
      event.preventDefault();
      if (reserveStatus) reserveStatus.textContent = "ご希望日を選択してください。";
      return;
    }

    if (!reserveForm.querySelector('input[name="time"]:checked')) {
      event.preventDefault();
      if (reserveStatus) reserveStatus.textContent = "ご希望時間を選択してください。";
      return;
    }

    if (action && action !== "#") return;

    event.preventDefault();

    if (reserveStatus) {
      reserveStatus.textContent =
        "現在はデザイン確認用です。実際に送信するには、formタグの action にFormspreeのURLを設定してください。";
    }
  });
}