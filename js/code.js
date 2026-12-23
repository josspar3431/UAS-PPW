const cari = document.getElementById("cari");
const buttons = document.querySelectorAll(".filter");
const resetBtn = document.getElementById("reset");
const cards = document.querySelectorAll(".card");
const kosong = document.getElementById("kosong");
let kategori = "Semua";

function saring() {
  const q = cari.value.trim().toLowerCase();
  let tampil = 0;
  cards.forEach((card) => {
    const cocokKat = kategori === "Semua" || card.dataset.cat === kategori;
    const cocokTeks = !q || card.textContent.toLowerCase().includes(q);
    const show = cocokKat && cocokTeks;
    card.hidden = !show;
    if (show) tampil++;
  });
  kosong.hidden = tampil > 0;
}

cari.addEventListener("input", saring);
buttons.forEach((btn) =>
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    kategori = btn.dataset.cat;
    saring();
  })
);
resetBtn.addEventListener("click", () => {
  cari.value = "";
  kategori = "Semua";
  buttons.forEach((b) => b.classList.toggle("active", b.dataset.cat === "Semua"));
  saring();
});

const form = document.getElementById("form");
const feedback = document.getElementById("feedback");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = form.nama.value.trim();
  const email = form.email.value.trim();
  const topik = form.topik.value;
  const pesan = form.pesan.value.trim();

  if (!nama || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !topik || !pesan) {
    feedback.className = "err";
    feedback.textContent = "Lengkapi nama, email valid, topik, dan pesan.";
    return;
  }
  feedback.className = "ok";
  feedback.textContent = `Terima kasih, ${nama}. Pertanyaan "${topik}" berhasil dikirim (simulasi).`;
  form.reset();
});

const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.dataset.theme = savedTheme;
}
themeToggle.textContent = root.dataset.theme === "dark" ? "☀" : "☾";

themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
  themeToggle.textContent = next === "dark" ? "☀" : "☾";
});