const i18n = {
  ar: {
    dir: "rtl",
    title: "سجل المصاريف",
    logout: "خروج",
    authTitle: "تسجيل الدخول المحلي",
    authHint: "أدخل اسماً لحسابك المحلي لحفظ عملياتك على هذا الجهاز فقط.",
    userPh: "الاسم أو اسم المستخدم",
    login: "دخول",
    greet: "مرحباً، ",
    today: "مصاريف اليوم",
    month: "مصاريف الشهر",
    income: "إجمالي الدخل المسجل",
    ocrTitle: "مسح إيصال أو لقطة شاشة (OCR)",
    ocrHint: "التقط صورة للإيصال أو ارفع لقطة شاشة لاستخراج المبلغ تلقائياً ومراجعته قبل الحفظ.",
    ocrBtn: "تصوير / رفع إيصال",
    ocrLoading: "جاري قراءة الصورة واستخراج البيانات...",
    ocrSuccess: "تم استخراج المبلغ وتعبئته في النموذج. راجعه ثم اضغط حفظ.",
    ocrNoAmount: "تمت قراءة الصورة لكن لم يُعثر على مبلغ واضح. أدخله يدوياً.",
    ocrError: "تعذر قراءة الصورة. تأكد من وضوح النص أو الاتصال بالإنترنت.",
    add: "إضافة عملية جديدة",
    amount: "المبلغ (د.ج)",
    note: "ملاحظة مختصرة (اختياري)",
    save: "حفظ العملية",
    stats: "ملخص المصاريف حسب الفئة",
    history: "آخر العمليات",
    allCats: "الكل",
    empty: "لا توجد عمليات مسجلة بعد.",
    del: "حذف",
    curr: "د.ج",
    navHome: "الرئيسية",
    navHistory: "السجل والإحصائيات",
    cats: { topup: "شحن رصيد", bills: "دفع فاتورة", transfer: "تحويل أموال", other: "أخرى" },
    dirs: { out: "مصروف (خارج)", in: "دخل (إيداع)" }
  },
  en: {
    dir: "ltr",
    title: "Expense Log",
    logout: "Logout",
    authTitle: "Local Sign In",
    authHint: "Enter a name for your local profile to save data on this device only.",
    userPh: "Name or username",
    login: "Sign In",
    greet: "Welcome, ",
    today: "Today's Expenses",
    month: "Monthly Expenses",
    income: "Total Recorded Income",
    ocrTitle: "Scan Receipt or Screenshot (OCR)",
    ocrHint: "Take a photo of your receipt or upload a screenshot to auto-fill the amount for review.",
    ocrBtn: "Capture / Upload Receipt",
    ocrLoading: "Reading image and extracting data...",
    ocrSuccess: "Amount extracted and filled below. Please review before saving.",
    ocrNoAmount: "Image read, but no clear amount was found. Please enter it manually.",
    ocrError: "Could not read the image. Check image clarity or internet connection.",
    add: "Add New Transaction",
    amount: "Amount (DZD)",
    note: "Short note (optional)",
    save: "Save Transaction",
    stats: "Expenses by Category",
    history: "Recent Transactions",
    allCats: "All",
    empty: "No transactions recorded yet.",
    del: "Delete",
    curr: "DZD",
    navHome: "Home",
    navHistory: "History & Stats",
    cats: { topup: "Mobile Top-up", bills: "Bill Payment", transfer: "Money Transfer", other: "Other" },
    dirs: { out: "Expense (Out)", in: "Income (In)" }
  },
  fr: {
    dir: "ltr",
    title: "Journal des Dépenses",
    logout: "Quitter",
    authTitle: "Connexion locale",
    authHint: "Entrez un nom de profil local pour enregistrer vos données sur cet appareil uniquement.",
    userPh: "Nom ou identifiant",
    login: "Entrer",
    greet: "Bienvenue, ",
    today: "Dépenses du jour",
    month: "Dépenses du mois",
    income: "Total des entrées",
    ocrTitle: "Scanner un reçu / capture (OCR)",
    ocrHint: "Prenez un reçu en photo ou importez une capture pour pré-remplir le montant.",
    ocrBtn: "Photographier / Importer",
    ocrLoading: "Lecture de l'image en cours...",
    ocrSuccess: "Montant extrait et pré-rempli. Vérifiez avant d'enregistrer.",
    ocrNoAmount: "Image lue, mais aucun montant clair détecté. Saisissez-le manuellement.",
    ocrError: "Impossible de lire l'image. Vérifiez la netteté ou la connexion.",
    add: "Ajouter une opération",
    amount: "Montant (DZD)",
    note: "Note courte (facultatif)",
    save: "Enregistrer",
    stats: "Dépenses par catégorie",
    history: "Opérations récentes",
    allCats: "Tout",
    empty: "Aucune opération enregistrée.",
    del: "Suppr.",
    curr: "DZD",
    navHome: "Accueil",
    navHistory: "Historique & Stats",
    cats: { topup: "Recharge", bills: "Paiement facture", transfer: "Transfert", other: "Autre" },
    dirs: { out: "Dépense (Sortie)", in: "Entrée (Dépôt)" }
  }
};

const langSelect = document.getElementById("langSelect");
langSelect.value = localStorage.getItem("dzd_language") || "ar";
let currentUser = localStorage.getItem("expense_user") || "";
let txs = JSON.parse(localStorage.getItem("txs_v2") || "[]");
let activeTab = "home";

function switchTab(tab) {
  activeTab = tab;
  document.getElementById("tabHome").classList.toggle("hidden", tab !== "home");
  document.getElementById("tabHistory").classList.toggle("hidden", tab !== "history");
  document.getElementById("navHomeBtn").classList.toggle("active", tab === "home");
  document.getElementById("navHistoryBtn").classList.toggle("active", tab === "history");
}

function applyLang() {
  const l = langSelect.value;
  const t = i18n[l];
  document.documentElement.lang = l;
  document.documentElement.dir = t.dir;

  document.getElementById("appTitle").textContent = t.title;
  document.getElementById("logoutBtn").textContent = t.logout;
  document.getElementById("lblAuthTitle").textContent = t.authTitle;
  document.getElementById("lblAuthHint").textContent = t.authHint;
  document.getElementById("usernameInput").placeholder = t.userPh;
  document.getElementById("loginBtn").textContent = t.login;
  document.getElementById("lblToday").textContent = t.today;
  document.getElementById("lblMonth").textContent = t.month;
  document.getElementById("lblIncome").textContent = t.income;
  document.getElementById("lblOcrTitle").textContent = t.ocrTitle;
  document.getElementById("lblOcrHint").textContent = t.ocrHint;
  document.getElementById("lblOcrBtn").textContent = t.ocrBtn;
  document.getElementById("lblAdd").textContent = t.add;
  document.getElementById("amountInput").placeholder = t.amount;
  document.getElementById("noteInput").placeholder = t.note;
  document.getElementById("saveBtn").textContent = t.save;
  document.getElementById("lblStats").textContent = t.stats;
  document.getElementById("lblHistory").textContent = t.history;
  document.getElementById("lblNavHome").textContent = t.navHome;
  document.getElementById("lblNavHistory").textContent = t.navHistory;

  const catSel = document.getElementById("catInput");
  catSel.options[0].text = t.cats.topup;
  catSel.options[1].text = t.cats.bills;
  catSel.options[2].text = t.cats.transfer;
  catSel.options[3].text = t.cats.other;

  const filterSel = document.getElementById("filterCat");
  filterSel.options[0].text = t.allCats;
  filterSel.options[1].text = t.cats.topup;
  filterSel.options[2].text = t.cats.bills;
  filterSel.options[3].text = t.cats.transfer;
  filterSel.options[4].text = t.cats.other;

  const dirSel = document.getElementById("dirInput");
  dirSel.options[0].text = t.dirs.out;
  dirSel.options[1].text = t.dirs.in;

  updateView();
}

function setOcrStatus(message, type) {
  const statusEl = document.getElementById("ocrStatus");
  statusEl.textContent = message;
  statusEl.className = `ocr-status ${type}`;
  statusEl.classList.remove("hidden");
}

function extractAmountFromText(text) {
  // يبحث عن أرقام متبوعة أو غير متبوعة بعملة مثل DZD / DA / دج
  const currencyRegex = /(\d[\d\s,.]{0,12})\s*(?:DZD|DA|د\.?\s*ج)/i;
  const currencyMatch = text.match(currencyRegex);
  if (currencyMatch) {
    const cleaned = currencyMatch[1].replace(/\s/g, "").replace(",", ".");
    const num = parseFloat(cleaned);
    if (!isNaN(num) && num > 0) return num;
  }

  // خيار احتياطي: أخذ أول رقم عشري أو رقم صحيح معقول كمبلغ
  const numMatches = text.match(/\b\d{2,7}(?:[.,]\d{1,2})?\b/g);
  if (numMatches && numMatches.length > 0) {
    const num = parseFloat(numMatches[0].replace(",", "."));
    if (!isNaN(num) && num > 0) return num;
  }
  return null;
}

async function scanReceipt(event) {
  const file = event.target.files[0];
  if (!file) return;

  const t = i18n[langSelect.value];
  const preview = document.getElementById("receiptPreview");
  preview.src = URL.createObjectURL(file);
  preview.classList.remove("hidden");

  setOcrStatus(t.ocrLoading, "loading");

  try {
    if (typeof Tesseract === "undefined") {
      throw new Error("Tesseract library not loaded");
    }

    const result = await Tesseract.recognize(file, "eng+fra+ara");
    const text = (result.data && result.data.text) ? result.data.text.trim() : "";
    const amount = extractAmountFromText(text);

    if (amount !== null) {
      document.getElementById("amountInput").value = amount;
      const snippet = text.replace(/\s+/g, " ").slice(0, 45);
      if (snippet && !document.getElementById("noteInput").value.trim()) {
        document.getElementById("noteInput").value = snippet;
      }
      setOcrStatus(t.ocrSuccess, "success");
    } else {
      setOcrStatus(t.ocrNoAmount, "loading");
    }
  } catch (err) {
    console.error("OCR Error:", err);
    setOcrStatus(t.ocrError, "error");
  }
}

function login() {
  const name = document.getElementById("usernameInput").value.trim();
  if (!name) return;
  currentUser = name;
  localStorage.setItem("expense_user", currentUser);
  updateView();
}

function logout() {
  currentUser = "";
  localStorage.removeItem("expense_user");
  document.getElementById("usernameInput").value = "";
  updateView();
}

function updateView() {
  const t = i18n[langSelect.value];
  const authSec = document.getElementById("authSection");
  const appSec = document.getElementById("appSection");
  const logoutBtn = document.getElementById("logoutBtn");
  const bottomNav = document.getElementById("bottomNav");

  if (currentUser) {
    authSec.classList.add("hidden");
    appSec.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");
    bottomNav.classList.remove("hidden");
    document.getElementById("greetingText").textContent = `${t.greet}${currentUser}`;
    switchTab(activeTab);
    render();
  } else {
    authSec.classList.remove("hidden");
    appSec.classList.add("hidden");
    logoutBtn.classList.add("hidden");
    bottomNav.classList.add("hidden");
  }
}

function addTx() {
  const amount = parseFloat(document.getElementById("amountInput").value);
  if (!amount || amount <= 0) return;

  const tx = {
    id: Date.now(),
    amount,
    cat: document.getElementById("catInput").value,
    dir: document.getElementById("dirInput").value,
    note: document.getElementById("noteInput").value.trim(),
    date: new Date().toISOString()
  };

  txs.unshift(tx);
  localStorage.setItem("txs_v2", JSON.stringify(txs));
  document.getElementById("amountInput").value = "";
  document.getElementById("noteInput").value = "";
  document.getElementById("receiptInput").value = "";
  document.getElementById("receiptPreview").classList.add("hidden");
  document.getElementById("ocrStatus").classList.add("hidden");
  render();
}

function deleteTx(id) {
  txs = txs.filter(item => item.id !== id);
  localStorage.setItem("txs_v2", JSON.stringify(txs));
  render();
}

function render() {
  const t = i18n[langSelect.value];
  const now = new Date();
  const todayStr = now.toISOString().slice(0, 10);
  const monthStr = now.toISOString().slice(0, 7);
  const selectedFilter = document.getElementById("filterCat").value;

  let todaySum = 0, monthSum = 0, incomeSum = 0, totalOut = 0;
  const catSums = { topup: 0, bills: 0, transfer: 0, other: 0 };

  txs.forEach(item => {
    if (item.dir === "out") {
      totalOut += item.amount;
      catSums[item.cat] = (catSums[item.cat] || 0) + item.amount;
      if (item.date.slice(0, 10) === todayStr) todaySum += item.amount;
      if (item.date.slice(0, 7) === monthStr) monthSum += item.amount;
    } else if (item.dir === "in") {
      incomeSum += item.amount;
    }
  });

  document.getElementById("todayTotal").textContent = `${todaySum} ${t.curr}`;
  document.getElementById("monthTotal").textContent = `${monthSum} ${t.curr}`;
  document.getElementById("incomeTotal").textContent = `+${incomeSum} ${t.curr}`;

  const filteredTxs = selectedFilter === "all"
    ? txs
    : txs.filter(item => item.cat === selectedFilter);

  const listEl = document.getElementById("txList");
  listEl.innerHTML = "";

  if (filteredTxs.length === 0) {
    listEl.innerHTML = `<div class="empty-msg">${t.empty}</div>`;
  } else {
    filteredTxs.forEach(item => {
      const div = document.createElement("div");
      div.className = "tx-item";
      div.innerHTML = `
        <div class="tx-info">
          <strong>${t.cats[item.cat]}</strong>
          <small>${item.note ? item.note + " • " : ""}${item.date.slice(0, 10)}</small>
        </div>
        <div class="tx-right">
          <span class="${item.dir}">${item.dir === "out" ? "-" : "+"}${item.amount} ${t.curr}</span>
          <button class="btn-del" onclick="deleteTx(${item.id})">${t.del}</button>
        </div>
      `;
      listEl.appendChild(div);
    });
  }

  const statsEl = document.getElementById("statsContainer");
  statsEl.innerHTML = "";
  Object.keys(catSums).forEach(key => {
    const val = catSums[key];
    const pct = totalOut > 0 ? Math.round((val / totalOut) * 100) : 0;
    const bar = document.createElement("div");
    bar.className = "cat-bar";
    bar.innerHTML = `
      <div class="cat-bar-top">
        <span>${t.cats[key]}</span>
        <strong>${val} ${t.curr} (${pct}%)</strong>
      </div>
      <div class="progress"><div class="progress-fill" style="width:${pct}%"></div></div>
    `;
    statsEl.appendChild(bar);
  });
}

langSelect.addEventListener("change", () => { localStorage.setItem("dzd_language", langSelect.value); applyLang(); });
applyLang();
