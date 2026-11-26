// Anggaran Keluarga Harmoni — contoh rumah tangga empat orang, semua angka dalam rupiah.
// Semua data tinggal di file ini; tidak ada permintaan jaringan. Angka antar-bagian
// dihitung dari sumber yang sama sehingga selalu konsisten.
"use strict";

const CATEGORIES = ["Makanan", "Transport", "Rumah", "Pendidikan", "Kesehatan", "Hiburan", "Lainnya"];
const COLORS = {
  Makanan: "#2e8b57", Transport: "#2470a8", Rumah: "#7d6b00", Pendidikan: "#8e44ad",
  Kesehatan: "#c0392b", Hiburan: "#e67e22", Lainnya: "#7f8c8d",
};
const BUDGET = { Makanan: 4000000, Transport: 1400000, Rumah: 2100000, Pendidikan: 2200000, Kesehatan: 600000, Hiburan: 900000, Lainnya: 700000 };

const MONTHS = [
  { key: "2026-06", label: "Juni 2026", short: "Jun",
    income: [["Gaji ayah", "Gaji bulanan, karyawan swasta", 9000000], ["Gaji ibu", "Gaji bulanan, guru honorer", 3600000], ["Usaha sampingan", "Jualan makanan ringan online", 1300000]],
    cats: { Makanan: 3600000, Transport: 1150000, Rumah: 2050000, Pendidikan: 1900000, Kesehatan: 450000, Hiburan: 700000, Lainnya: 550000 } },
  { key: "2026-07", label: "Juli 2026", short: "Jul",
    income: [["Gaji ayah", "Gaji bulanan, karyawan swasta", 9200000], ["Gaji ibu", "Gaji bulanan, guru honorer", 3600000], ["Usaha sampingan", "Jualan makanan ringan online", 1300000]],
    cats: { Makanan: 3750000, Transport: 1200000, Rumah: 2050000, Pendidikan: 1950000, Kesehatan: 520000, Hiburan: 650000, Lainnya: 600000 } },
  { key: "2026-08", label: "Agustus 2026", short: "Agu",
    income: [["Gaji ayah", "Gaji bulanan, karyawan swasta", 9300000], ["Gaji ibu", "Gaji bulanan, guru honorer", 3700000], ["Usaha sampingan", "Jualan makanan ringan online", 1300000]],
    cats: { Makanan: 3900000, Transport: 1250000, Rumah: 2100000, Pendidikan: 2000000, Kesehatan: 480000, Hiburan: 750000, Lainnya: 620000 } },
  { key: "2026-09", label: "September 2026", short: "Sep",
    income: [["Gaji ayah", "Gaji bulanan, karyawan swasta", 9300000], ["Gaji ibu", "Gaji bulanan, guru honorer", 3700000], ["Usaha sampingan", "Jualan makanan ringan online", 1300000]],
    cats: { Makanan: 3800000, Transport: 1180000, Rumah: 2100000, Pendidikan: 2000000, Kesehatan: 600000, Hiburan: 700000, Lainnya: 580000 } },
  { key: "2026-10", label: "Oktober 2026", short: "Okt",
    income: [["Gaji ayah", "Gaji bulanan, karyawan swasta", 9400000], ["Gaji ibu", "Gaji bulanan, guru honorer", 3800000], ["Usaha sampingan", "Jualan makanan ringan online", 1300000]],
    cats: { Makanan: 4000000, Transport: 1300000, Rumah: 2100000, Pendidikan: 2100000, Kesehatan: 500000, Hiburan: 800000, Lainnya: 650000 } },
  { key: "2026-11", label: "November 2026", short: "Nov",
    income: [["Gaji ayah", "Gaji bulanan, karyawan swasta", 9500000], ["Gaji ibu", "Gaji bulanan, guru honorer", 3800000], ["Usaha sampingan", "Jualan makanan ringan online", 1500000]],
    cats: { Makanan: 4100000, Transport: 1350000, Rumah: 2100000, Pendidikan: 2100000, Kesehatan: 550000, Hiburan: 850000, Lainnya: 700000 } },
];

const DESCS = {
  Makanan: ["Belanja mingguan pasar", "Belanja bulanan supermarket", "Jajan dan makan di luar"],
  Transport: ["Bensin motor", "Bensin mobil", "Tol dan parkir"],
  Rumah: ["Perawatan dan perbaikan rumah", "Peralatan rumah tangga", "Kebersihan rumah"],
  Pendidikan: ["SPP anak pertama", "SPP anak kedua", "Buku dan alat tulis"],
  Kesehatan: ["Obat dan vitamin", "Periksa ke dokter", "Asuransi kesehatan (bagian)"],
  Hiburan: ["Langganan streaming", "Rekreasi keluarga", "Mainan dan hobi anak"],
  Lainnya: ["Pulsa dan internet", "Hadiah dan keperluan sosial", "Lain-lain"],
};

const GOALS = [
  { name: "Dana darurat", target: 30000000, saved: 18500000, monthly: 1200000 },
  { name: "Liburan keluarga", target: 12000000, saved: 7200000, monthly: 500000 },
  { name: "Pendidikan anak", target: 50000000, saved: 22000000, monthly: 800000 },
  { name: "DP rumah", target: 100000000, saved: 35000000, monthly: 550000 },
];

const BILLS = [
  { name: "SPP anak (dua anak)", due: 5, amount: 1500000, paid: true },
  { name: "Listrik", due: 10, amount: 650000, paid: true },
  { name: "Air", due: 10, amount: 180000, paid: true },
  { name: "Internet rumah", due: 15, amount: 350000, paid: true },
  { name: "Iuran RT", due: 15, amount: 50000, paid: true },
  { name: "Asuransi kesehatan", due: 20, amount: 600000, paid: false },
  { name: "Cicilan motor", due: 25, amount: 850000, paid: false },
];

let currentMonth = "2026-11";
let added = {}; // key bulan -> daftar pengeluaran tambahan dari formulir
let sortKey = "date", sortDir = 1, filterCat = "Semua", showBudget = false;

function fmt(n) { return "Rp " + Math.round(n).toLocaleString("id-ID"); }
function jt(n) { return (n / 1000000).toFixed(1) + " jt"; }
function $(id) { return document.getElementById(id); }
function month() { return MONTHS.find((m) => m.key === currentMonth); }
function incomeTotal(m) { return m.income.reduce((s, r) => s + r[2], 0); }
function spendTotal(m) {
  const extra = (added[m.key] || []).reduce((s, r) => s + r.amount, 0);
  return CATEGORIES.reduce((s, c) => s + m.cats[c], 0) + extra;
}
function catTotals(m) {
  const t = Object.assign({}, m.cats);
  for (const r of added[m.key] || []) t[r.cat] = (t[r.cat] || 0) + r.amount;
  return t;
}
// Transaksi rinci dibuat deterministik dari total kategori: 45% / 35% / 20%,
// dibulatkan ke ribuan dan disesuaikan agar jumlahnya persis sama dengan total.
function transactions(m) {
  const rows = [];
  CATEGORIES.forEach((cat, ci) => {
    const total = catTotals(m)[cat];
    const base = m.cats[cat];
    const parts = [0.45, 0.35, 0.20];
    let acc = 0;
    parts.forEach((p, i) => {
      let amt;
      if (i < 2) { amt = Math.round((base * p) / 1000) * 1000; acc += amt; }
      else { amt = total - acc; }
      const day = 2 + ci * 2 + i * 7;
      rows.push({ date: m.key + "-" + String(Math.min(day, 28)).padStart(2, "0"), desc: DESCS[cat][i], cat, amount: amt });
    });
  });
  for (const r of added[m.key] || []) rows.push(r);
  return rows;
}

// ---------- grafik (canvas, kode sendiri) ----------
function setupCanvas(cv) {
  const dpr = window.devicePixelRatio || 1;
  const w = cv.width, h = cv.height;
  cv.style.aspectRatio = w + " / " + h;
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.font = "12px system-ui, sans-serif";
  return { ctx, w, h };
}

function drawDonut() {
  const cv = $("donutChart"); if (!cv) return;
  const { ctx, w, h } = setupCanvas(cv);
  const t = catTotals(month());
  const total = CATEGORIES.reduce((s, c) => s + t[c], 0);
  const cx = 130, cy = h / 2, r = 105;
  let a = -Math.PI / 2;
  for (const c of CATEGORIES) {
    const frac = t[c] / total, sweep = frac * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep); ctx.closePath();
    ctx.fillStyle = COLORS[c]; ctx.fill();
    const mid = a + sweep / 2;
    const lx = Math.max(24, Math.min(w - 24, cx + Math.cos(mid) * (r + 26)));
    const ly = Math.max(14, Math.min(h - 8, cy + Math.sin(mid) * (r + 26)));
    ctx.fillStyle = "#22301f"; ctx.textAlign = "center";
    ctx.fillText(Math.round(frac * 100) + "%", lx, ly);
    a += sweep;
  }
  ctx.beginPath(); ctx.arc(cx, cy, 52, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
  ctx.fillStyle = "#22301f"; ctx.textAlign = "center";
  ctx.fillText("Total", cx, cy - 6);
  ctx.font = "bold 13px system-ui, sans-serif";
  ctx.fillText(jt(total), cx, cy + 12);
  ctx.font = "12px system-ui, sans-serif";
  $("donutLegend").innerHTML = CATEGORIES.map((c) =>
    `<li><span class="swatch" style="background:${COLORS[c]}"></span>${c} — ${fmt(t[c])} (${Math.round(t[c] / total * 100)}%)</li>`).join("");
}

function drawGroupedBars(cv, seriesA, seriesB, labelA, labelB) {
  const { ctx, w, h } = setupCanvas(cv);
  const padL = 52, padB = 34, padT = 26, padR = 10;
  const maxV = Math.max(...seriesA, ...seriesB) * 1.15;
  const chartW = w - padL - padR, chartH = h - padT - padB;
  ctx.strokeStyle = "#c9d4c5"; ctx.fillStyle = "#5c6b57"; ctx.textAlign = "right";
  for (let i = 0; i <= 4; i++) {
    const y = padT + chartH - (chartH * i) / 4;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    ctx.fillText(jt((maxV * i) / 4), padL - 6, y + 4);
  }
  const n = seriesA.length, slot = chartW / n, bw = Math.min(34, slot / 3);
  ctx.textAlign = "center";
  for (let i = 0; i < n; i++) {
    const x0 = padL + i * slot + slot / 2;
    const hA = (seriesA[i] / maxV) * chartH, hB = (seriesB[i] / maxV) * chartH;
    ctx.fillStyle = "#2e8b57"; ctx.fillRect(x0 - bw - 3, padT + chartH - hA, bw, hA);
    ctx.fillStyle = "#d98c8c"; ctx.fillRect(x0 + 3, padT + chartH - hB, bw, hB);
    ctx.fillStyle = "#22301f";
    ctx.fillText(jt(seriesA[i]), x0 - bw / 2 - 3, padT + chartH - hA - 5);
    ctx.fillText(jt(seriesB[i]), x0 + bw / 2 + 3, padT + chartH - hB - 5);
    ctx.fillText(MONTHS[i].short, x0, h - 12);
  }
  ctx.textAlign = "left"; ctx.fillStyle = "#2e8b57"; ctx.fillText("■ " + labelA, padL, 14);
  ctx.fillStyle = "#c0392b"; ctx.fillText("■ " + labelB, padL + 130, 14);
}

function drawTrend() {
  drawGroupedBars($("trendChart"),
    MONTHS.map((m) => incomeTotal(m)), MONTHS.map((m) => spendTotal(m)),
    "Pemasukan", "Pengeluaran");
}

function drawGoalsInto(cv) {
  const { ctx, w, h } = setupCanvas(cv);
  const padL = 150, padR = 130, top = 30, rowH = (h - top - 30) / GOALS.length;
  ctx.textAlign = "left"; ctx.font = "bold 13px system-ui, sans-serif"; ctx.fillStyle = "#22301f";
  GOALS.forEach((g, i) => {
    const y = top + i * rowH + rowH / 2;
    const pct = g.saved / g.target;
    ctx.fillStyle = "#22301f"; ctx.fillText(g.name, 8, y + 4);
    ctx.fillStyle = "#e3e9e0"; ctx.fillRect(padL, y - 11, w - padL - padR, 22);
    ctx.fillStyle = "#2e8b57"; ctx.fillRect(padL, y - 11, (w - padL - padR) * pct, 22);
    ctx.fillStyle = "#22301f"; ctx.font = "13px system-ui, sans-serif";
    ctx.fillText(Math.round(pct * 100) + "%  ·  " + fmt(g.saved) + " / " + fmt(g.target), padL + (w - padL - padR) * pct + 8 > w - padR + 40 ? padL + 4 : padL + (w - padL - padR) * pct + 8, y + 4);
    ctx.font = "bold 13px system-ui, sans-serif";
  });
}

// ---------- render tiap bagian ----------
function renderHome() {
  const m = month();
  const inc = incomeTotal(m), sp = spendTotal(m), sv = inc - sp;
  $("monthLabel").textContent = m.label;
  document.querySelectorAll(".monthLabelInline").forEach((el) => { el.textContent = m.label; });
  $("sumIncome").textContent = fmt(inc);
  $("sumIncomeNote").textContent = "3 sumber pemasukan";
  $("sumSpend").textContent = fmt(sp);
  $("sumSpendNote").textContent = CATEGORIES.length + " kategori pengeluaran";
  $("sumSave").textContent = fmt(sv);
  $("saveRate").textContent = "Tingkat tabungan " + Math.round((sv / inc) * 100) + "% dari pemasukan";
  $("sumBalance").textContent = fmt(sv);
  const unpaid = BILLS.filter((b) => !b.paid);
  $("upcomingBills").innerHTML = unpaid.length
    ? unpaid.map((b) => `<li><span>${b.name} — jatuh tempo ${b.due} ${m.label}</span><strong>${fmt(b.amount)}</strong></li>`).join("")
    : "<li>Semua tagihan bulan ini sudah lunas.</li>";
  drawDonut(); drawTrend(); drawGoalsInto($("goalChart"));
}

function renderIncome() {
  const m = month();
  const inc = incomeTotal(m);
  $("incTotal").textContent = fmt(inc);
  $("incAvg").textContent = fmt(MONTHS.reduce((s, x) => s + incomeTotal(x), 0) / MONTHS.length);
  $("incomeTable").querySelector("tbody").innerHTML = m.income.map((r) =>
    `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="num">${fmt(r[2])}</td><td class="num">${Math.round((r[2] / inc) * 100)}%</td></tr>`).join("") +
    `<tr><td><strong>Total</strong></td><td></td><td class="num"><strong>${fmt(inc)}</strong></td><td class="num"><strong>100%</strong></td></tr>`;
  const { ctx, w, h } = setupCanvas($("incomeTrend"));
  const vals = MONTHS.map((x) => incomeTotal(x));
  const maxV = Math.max(...vals) * 1.15, padL = 52, padB = 30, padT = 16;
  ctx.fillStyle = "#5c6b57"; ctx.textAlign = "right";
  for (let i = 0; i <= 4; i++) {
    const y = padT + (h - padT - padB) - ((h - padT - padB) * i) / 4;
    ctx.strokeStyle = "#c9d4c5"; ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - 10, y); ctx.stroke();
    ctx.fillText(jt((maxV * i) / 4), padL - 6, y + 4);
  }
  const slot = (w - padL - 10) / vals.length;
  ctx.textAlign = "center";
  vals.forEach((v, i) => {
    const bh = (v / maxV) * (h - padT - padB);
    ctx.fillStyle = "#2e8b57";
    ctx.fillRect(padL + i * slot + 18, padT + (h - padT - padB) - bh, slot - 36, bh);
    ctx.fillStyle = "#22301f"; ctx.fillText(jt(v), padL + i * slot + slot / 2, padT + (h - padT - padB) - bh - 6);
    ctx.fillText(MONTHS[i].short, padL + i * slot + slot / 2, h - 10);
  });
}

function renderExpenses() {
  const m = month(), t = catTotals(m);
  const sp = spendTotal(m), bud = CATEGORIES.reduce((s, c) => s + BUDGET[c], 0);
  $("expTotal").textContent = fmt(sp);
  $("expBudget").textContent = fmt(bud);
  const diff = bud - sp;
  $("expDiff").textContent = fmt(Math.abs(diff));
  $("expDiffNote").textContent = diff >= 0 ? "Di bawah anggaran — bagus" : "Melebihi anggaran";
  $("budgetPanel").hidden = !showBudget;
  $("toggleActual").classList.toggle("active", !showBudget);
  $("toggleBudget").classList.toggle("active", showBudget);
  $("budgetTable").querySelector("tbody").innerHTML = CATEGORIES.map((c) => {
    const d = BUDGET[c] - t[c];
    return `<tr><td>${c}</td><td class="num">${fmt(BUDGET[c])}</td><td class="num">${fmt(t[c])}</td><td class="num">${fmt(Math.abs(d))}</td><td><span class="pill ${d >= 0 ? "under" : "over"}">${d >= 0 ? "Di bawah anggaran" : "Melebihi anggaran"}</span></td></tr>`;
  }).join("");
  let rows = transactions(m);
  if (filterCat !== "Semua") rows = rows.filter((r) => r.cat === filterCat);
  rows.sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey];
    return (av < bv ? -1 : av > bv ? 1 : 0) * sortDir;
  });
  $("expenseTable").querySelector("tbody").innerHTML = rows.map((r) =>
    `<tr><td>${r.date}</td><td>${r.desc}</td><td>${r.cat}</td><td class="num">${fmt(r.amount)}</td></tr>`).join("");
  $("expCount").textContent = rows.length + " transaksi ditampilkan · total " + fmt(rows.reduce((s, r) => s + r.amount, 0)) +
    (filterCat !== "Semua" ? " (kategori " + filterCat + ")" : "");
}

function renderGoals() {
  const m = month();
  const saved = GOALS.reduce((s, g) => s + g.saved, 0);
  const target = GOALS.reduce((s, g) => s + g.target, 0);
  $("goalMonthSave").textContent = fmt(incomeTotal(m) - spendTotal(m));
  $("goalSaved").textContent = fmt(saved);
  $("savedTotal").textContent = fmt(saved);
  $("goalPct").textContent = Math.round((saved / target) * 100) + "%";
  $("goalTable").querySelector("tbody").innerHTML = GOALS.map((g) =>
    `<tr><td>${g.name}</td><td class="num">${fmt(g.target)}</td><td class="num">${fmt(g.saved)}</td><td class="num">${fmt(g.target - g.saved)}</td><td class="num">${Math.round((g.saved / g.target) * 100)}%</td><td class="num">${fmt(g.monthly)}</td></tr>`).join("");
  drawGoalsInto($("goalChart2"));
}

function renderBills() {
  const total = BILLS.reduce((s, b) => s + b.amount, 0);
  const unpaid = BILLS.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  $("billTotal").textContent = fmt(total);
  $("billUnpaid").textContent = fmt(unpaid);
  $("billPaid").textContent = fmt(total - unpaid);
  $("billTable").querySelector("tbody").innerHTML = BILLS.map((b, i) =>
    `<tr><td>${b.name}</td><td>${b.due} ${month().label}</td><td class="num">${fmt(b.amount)}</td>` +
    `<td><span class="pill ${b.paid ? "paid" : "unpaid"}">${b.paid ? "Lunas" : "Belum dibayar"}</span></td>` +
    `<td>${b.paid ? "" : `<button type="button" class="pay-btn" data-bill="${i}">Tandai lunas</button>`}</td></tr>`).join("");
}

function renderReport() {
  const avgSave = MONTHS.reduce((s, m) => s + (incomeTotal(m) - spendTotal(m)) / incomeTotal(m), 0) / MONTHS.length;
  $("repSaveRate").textContent = Math.round(avgSave * 100) + "%";
  $("reportTable").querySelector("tbody").innerHTML = MONTHS.map((m) => {
    const inc = incomeTotal(m), sp = spendTotal(m), sv = inc - sp;
    return `<tr><td>${m.label}</td><td class="num">${fmt(inc)}</td><td class="num">${fmt(sp)}</td><td class="num">${fmt(sv)}</td><td class="num">${Math.round((sv / inc) * 100)}%</td></tr>`;
  }).join("");
  const notes = [
    "Pemasukan naik dari Rp 13.900.000 (Juni) menjadi Rp 14.800.000 (November), didorong usaha sampingan yang tumbuh.",
    "Makanan selalu menjadi kategori terbesar, sekitar sepertiga dari semua pengeluaran.",
    "Keluarga ini tidak pernah melebihi anggaran Rp 11.900.000 dalam enam bulan terakhir.",
    "Total yang ditabung selama enam bulan: " + fmt(MONTHS.reduce((s, m) => s + incomeTotal(m) - spendTotal(m), 0)) + ".",
  ];
  $("reportNotes").innerHTML = notes.map((n) => `<li>${n}</li>`).join("");
  drawGroupedBars($("reportChart"),
    MONTHS.map((m) => incomeTotal(m)), MONTHS.map((m) => spendTotal(m)),
    "Pemasukan", "Pengeluaran");
}

function renderAll() {
  renderHome(); renderIncome(); renderExpenses(); renderGoals(); renderBills(); renderReport();
}

function showSection(id) {
  document.querySelectorAll(".page").forEach((p) => { p.hidden = p.id !== id; });
  document.querySelectorAll(".mainnav a").forEach((a) => a.classList.toggle("active", a.dataset.section === id));
  if (id === "beranda") { drawDonut(); drawTrend(); drawGoalsInto($("goalChart")); }
  if (id === "pemasukan") renderIncome();
  if (id === "tabungan") drawGoalsInto($("goalChart2"));
  if (id === "laporan") renderReport();
  window.scrollTo(0, 0);
}

// ---------- wiring ----------
(function init() {
  const sel = $("monthSelect");
  MONTHS.forEach((m) => {
    const o = document.createElement("option");
    o.value = m.key; o.textContent = m.label; sel.appendChild(o);
  });
  sel.value = currentMonth;
  sel.addEventListener("change", () => { currentMonth = sel.value; renderAll(); });

  const catSel = $("catFilter"), fCat = $("fCat");
  CATEGORIES.forEach((c) => {
    const o1 = document.createElement("option"); o1.value = c; o1.textContent = c; catSel.appendChild(o1);
    const o2 = document.createElement("option"); o2.value = c; o2.textContent = c; fCat.appendChild(o2);
  });
  catSel.addEventListener("change", () => { filterCat = catSel.value; renderExpenses(); });

  document.querySelectorAll("#expenseTable th[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const k = th.dataset.sort;
      if (sortKey === k) sortDir = -sortDir; else { sortKey = k; sortDir = 1; }
      renderExpenses();
    });
  });

  $("toggleActual").addEventListener("click", () => { showBudget = false; renderExpenses(); });
  $("toggleBudget").addEventListener("click", () => { showBudget = true; renderExpenses(); });

  $("addExpenseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const row = {
      date: $("fDate").value,
      desc: $("fDesc").value.trim(),
      cat: $("fCat").value,
      amount: Number($("fAmount").value),
    };
    if (!row.date || !row.desc || !(row.amount > 0)) { $("formMsg").textContent = "Lengkapi tanggal, keterangan, dan jumlah yang valid."; return; }
    (added[currentMonth] = added[currentMonth] || []).push(row);
    $("formMsg").textContent = "Ditambahkan: " + row.desc + " (" + row.cat + ") " + fmt(row.amount) + " — total dan grafik sudah diperbarui.";
    e.target.reset();
    renderAll();
  });

  $("billTable").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bill]");
    if (!btn) return;
    BILLS[Number(btn.dataset.bill)].paid = true;
    renderBills(); renderHome();
  });

  document.querySelectorAll("[data-section]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      showSection(a.dataset.section);
      history.replaceState(null, "", "#" + a.dataset.section);
    });
  });
  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (document.getElementById(id)) showSection(id);
  });

  const today = new Date();
  $("fDate").value = today.toISOString().slice(0, 10);
  renderAll();
  const start = location.hash.slice(1);
  if (start && document.getElementById(start)) showSection(start);
})();
