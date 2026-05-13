// Data Universitas
const universitas = [
  { kode:"UM", nama:"Universitas Negeri Malang", lokasi:"Malang, Jawa Timur", icon:"fa-school-flag", desc:"Beasiswa untuk calon guru dan tenaga kependidikan unggul." },
  { kode:"UNESA", nama:"Universitas Negeri Surabaya", lokasi:"Surabaya, Jawa Timur", icon:"fa-chalkboard-user", desc:"Mendukung pendidikan, olahraga, dan riset terapan." },
  { kode:"UGM", nama:"Universitas Gadjah Mada", lokasi:"Yogyakarta", icon:"fa-landmark", desc:"Universitas tertua dan terkemuka di Indonesia." },
  { kode:"UNP", nama:"Universitas Negeri Padang", lokasi:"Padang, Sumatera Barat", icon:"fa-mountain-sun", desc:"Pengembangan SDM unggul di kawasan Sumatera." },
  { kode:"ITS", nama:"Institut Teknologi Sepuluh Nopember", lokasi:"Surabaya, Jawa Timur", icon:"fa-microchip", desc:"Pusat keunggulan teknik, sains, dan inovasi maritim." },
  { kode:"ITB", nama:"Institut Teknologi Bandung", lokasi:"Bandung, Jawa Barat", icon:"fa-flask-vial", desc:"Pelopor pendidikan teknik dan sains modern Indonesia." },
];

// Render universitas
const grid = document.getElementById("univGrid");
universitas.forEach(u => {
  const card = document.createElement("div");
  card.className = "univ-card";
  card.innerHTML = `
    <div class="univ-icon"><i class="fas ${u.icon}"></i></div>
    <h3>${u.nama}</h3>
    <p class="lokasi"><i class="fas fa-location-dot"></i> ${u.lokasi}</p>
    <p class="desc">${u.desc}</p>
    <button onclick="pilihUniv('${u.kode}')"><i class="fas fa-pen-to-square"></i> Daftar</button>
  `;
  grid.appendChild(card);
});

// Pilih universitas → ke form
function pilihUniv(kode) {
  document.getElementById("universitas").value = kode;
  document.getElementById("daftar").scrollIntoView({ behavior:"smooth" });
}

// Hamburger
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
hamburger.addEventListener("click", () => navMenu.classList.toggle("active"));
document.querySelectorAll(".nav-menu a").forEach(a =>
  a.addEventListener("click", () => navMenu.classList.remove("active"))
);

// Submit form
const form = document.getElementById("formBeasiswa");
const modal = document.getElementById("modalSukses");
const modalText = document.getElementById("modalText");

form.addEventListener("submit", e => {
  e.preventDefault();
  const data = {
    nama: nama.value,
    email: email.value,
    telepon: telepon.value,
    nisn: nisn.value,
    universitas: document.getElementById("universitas").value,
    prodi: prodi.value,
    alasan: alasan.value,
    waktu: new Date().toLocaleString("id-ID"),
  };
  // Simpan ke localStorage
  const list = JSON.parse(localStorage.getItem("pendaftar") || "[]");
  list.push(data);
  localStorage.setItem("pendaftar", JSON.stringify(list));

  modalText.innerHTML = `Halo <b>${data.nama}</b>, pendaftaranmu di <b>${data.universitas}</b> telah kami terima. Cek email <b>${data.email}</b> untuk info selanjutnya.`;
  modal.classList.add("active");
  form.reset();
});

function closeModal() { modal.classList.remove("active"); }
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
