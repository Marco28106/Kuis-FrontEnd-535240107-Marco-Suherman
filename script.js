let users = JSON.parse(localStorage.getItem("users")) || [
  {
    email: "user@example.com",
    password: "password123",
    name: "Budi",
    phone: "081234567890",
  },
];

const navBar = document.getElementById("navBar");
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

if (navBar) {
  if (isLoggedIn && currentUser) {
    navBar.innerHTML = `<span>Halo, ${currentUser.name}</span>
      <button id="logoutBtn">Logout</button>`;
    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("currentUser");
      location.reload();
    });
  } else {
    navBar.innerHTML = `<a href="login.html" id="loginBtn">Login</a>`;
  }
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    users = JSON.parse(localStorage.getItem("users")) || [];
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const loginMessage = document.getElementById("loginMessage");

    if (!email || !password) {
      loginMessage.textContent = "Email dan kata sandi harus diisi!";
      loginMessage.className = "error";
      return;
    }

    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      loginMessage.textContent = "Login berhasil! Mengarahkan...";
      loginMessage.className = "success";
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(user));
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      loginMessage.textContent = "Email atau kata sandi salah!";
      loginMessage.className = "error";
    }
  });
}

const signupForm = document.getElementById("signupForm");
if (signupForm) {
  const emailInput = document.getElementById("signupEmail");
  const passwordInput = document.getElementById("signupPassword");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const fullNameInput = document.getElementById("fullName");
  const phoneInput = document.getElementById("phone");
  const signupMessage = document.getElementById("signupMessage");

  function validateField(field) {
    let value = field.value.trim();
    if (field === emailInput) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      field.setCustomValidity(
        emailRegex.test(value) ? "" : "Format email tidak valid!"
      );
    }
    if (field === passwordInput) {
      field.setCustomValidity(
        value.length >= 8 ? "" : "Kata sandi minimal 8 karakter!"
      );
    }
    if (field === confirmPasswordInput) {
      field.setCustomValidity(
        value === passwordInput.value.trim()
          ? ""
          : "Konfirmasi kata sandi tidak sesuai!"
      );
    }
    if (field === fullNameInput) {
      const nameRegex = /^[A-Za-z\s]{3,32}$/;
      field.setCustomValidity(
        nameRegex.test(value) ? "" : "Nama lengkap 3–32 huruf, tanpa angka!"
      );
    }
    if (field === phoneInput) {
      const phoneRegex = /^08\d{8,14}$/;
      field.setCustomValidity(
        phoneRegex.test(value)
          ? ""
          : "Nomor HP harus diawali 08, panjang 10–16 digit!"
      );
    }
  }

  [
    emailInput,
    passwordInput,
    confirmPasswordInput,
    fullNameInput,
    phoneInput,
  ].forEach((input) => {
    input.addEventListener("input", () => validateField(input));
    input.addEventListener("blur", () => input.reportValidity());
  });

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    [
      emailInput,
      passwordInput,
      confirmPasswordInput,
      fullNameInput,
      phoneInput,
    ].forEach(validateField);

    if (!signupForm.checkValidity()) {
      signupMessage.textContent = "Periksa kembali form yang salah!";
      signupMessage.className = "error";
      return;
    }

    users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((u) => u.email === emailInput.value.trim())) {
      signupMessage.textContent = "Email sudah terdaftar!";
      signupMessage.className = "error";
      return;
    }

    const newUser = {
      email: emailInput.value.trim(),
      password: passwordInput.value.trim(),
      name: fullNameInput.value.trim(),
      phone: phoneInput.value.trim(),
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    signupMessage.textContent = "Sign Up berhasil! Silakan login.";
    signupMessage.className = "success";
    signupForm.reset();
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (
    window.location.pathname.includes("beli-mobil.html") ||
    window.location.pathname.includes("beli-kesehatan.html") ||
    window.location.pathname.includes("beli-jiwa.html")
  ) {
    if (!isLoggedIn || !currentUser) {
      alert("Silakan login terlebih dahulu untuk membeli asuransi.");
      window.location.href = "login.html";
      return;
    }
  }
});

const hitungJiwaBtn = document.getElementById("hitungJiwa");
const resultJiwa = document.getElementById("resultJiwa");
const checkoutJiwa = document.getElementById("checkoutJiwa");

if (hitungJiwaBtn) {
  hitungJiwaBtn.addEventListener("click", () => {
    const tanggalLahir = document.getElementById("tanggalLahir").value;
    const pertanggungan =
      parseInt(document.getElementById("pertanggungan").value) || 0;

    if (!tanggalLahir || !pertanggungan) {
      alert("Lengkapi data terlebih dahulu!");
      return;
    }

    const lahir = new Date(tanggalLahir);
    const sekarang = new Date();
    let usia = sekarang.getFullYear() - lahir.getFullYear();
    if (
      sekarang.getMonth() < lahir.getMonth() ||
      (sekarang.getMonth() === lahir.getMonth() &&
        sekarang.getDate() < lahir.getDate())
    ) {
      usia--;
    }

    let tarif = 0;
    if (usia <= 30) tarif = 0.002;
    else if (usia <= 50) tarif = 0.004;
    else tarif = 0.01;

    const premi = Math.round(pertanggungan * tarif);
    resultJiwa.textContent = "Premi: Rp " + premi.toLocaleString();

    localStorage.setItem("premiTerakhir", premi);
    localStorage.setItem("produkTerakhir", "Asuransi Jiwa");

    checkoutJiwa.style.display = "block";
  });
}

const hitungKesBtn = document.getElementById("hitungKesehatan");
const resultKes = document.getElementById("resultKesehatan");
const checkoutKes = document.getElementById("checkoutKesehatan");

if (hitungKesBtn) {
  hitungKesBtn.addEventListener("click", () => {
    const tanggalLahir = document.getElementById("tanggalLahir").value;
    const merokok = document.getElementById("merokok").value;
    const hipertensi = document.getElementById("hipertensi").value;
    const diabetes = document.getElementById("diabetes").value;
    const nama = document.getElementById("namaKtp").value;
    const pekerjaan = document.getElementById("pekerjaan").value;

    if (
      !tanggalLahir ||
      !merokok ||
      !hipertensi ||
      !diabetes ||
      !nama ||
      !pekerjaan
    ) {
      alert("Lengkapi data terlebih dahulu!");
      return;
    }

    const lahir = new Date(tanggalLahir);
    const sekarang = new Date();
    let usia = sekarang.getFullYear() - lahir.getFullYear();
    if (
      sekarang.getMonth() < lahir.getMonth() ||
      (sekarang.getMonth() === lahir.getMonth() &&
        sekarang.getDate() < lahir.getDate())
    ) {
      usia--;
    }

    const P = 2000000;
    let m = 0;
    if (usia <= 20) m = 0.1;
    else if (usia <= 35) m = 0.2;
    else if (usia <= 50) m = 0.25;
    else m = 0.4;

    let premi = P + m * P;
    premi += merokok === "1" ? 0.5 * P : 0;
    premi += hipertensi === "1" ? 0.4 * P : 0;
    premi += diabetes === "1" ? 0.5 * P : 0;

    resultKes.textContent = "Premi: Rp " + premi.toLocaleString();

    localStorage.setItem("premiTerakhir", premi);
    localStorage.setItem("produkTerakhir", "Asuransi Kesehatan");

    checkoutKes.style.display = "block";
  });
}

const hitungMobilBtn = document.getElementById("hitungMobil");
const resultMobil = document.getElementById("resultMobil");
const checkoutMobil = document.getElementById("checkoutMobil");

if (hitungMobilBtn) {
  hitungMobilBtn.addEventListener("click", () => {
    const tahun = parseInt(document.getElementById("tahun").value) || 0;
    const harga = parseInt(document.getElementById("harga").value) || 0;
    const merk = document.getElementById("merk").value;
    const jenis = document.getElementById("jenis").value;
    const plat = document.getElementById("plat").value;
    const mesin = document.getElementById("mesin").value;
    const rangka = document.getElementById("rangka").value;
    const pemilik = document.getElementById("pemilik").value;
    const fotoDepan = document.getElementById("foto-depan").files[0];
    const fotoBelakang = document.getElementById("foto-belakang").files[0];
    const fotoKiri = document.getElementById("foto-kiri").files[0];
    const fotoKanan = document.getElementById("foto-kanan").files[0];
    const fotoDashboard = document.getElementById("foto-dashboard").files[0];
    const fotoMesin = document.getElementById("foto-mesin").files[0];

    if (
      !tahun ||
      !harga ||
      !merk ||
      !jenis ||
      !plat ||
      !mesin ||
      !rangka ||
      !pemilik ||
      !fotoDepan ||
      !fotoBelakang ||
      !fotoKiri ||
      !fotoKanan ||
      !fotoDashboard ||
      !fotoMesin
    ) {
      alert("Lengkapi semua data dan upload foto mobil!");
      return;
    }

    const umur = 2025 - tahun;
    let premi = 0;

    if (umur <= 3) premi = 0.025 * harga;
    else if (umur <= 5 && harga < 200000000) premi = 0.04 * harga;
    else if (umur <= 5 && harga >= 200000000) premi = 0.03 * harga;
    else premi = 0.05 * harga;

    premi = Math.round(premi);
    resultMobil.textContent = "Premi: Rp " + premi.toLocaleString();

    localStorage.setItem("premiTerakhir", premi);
    localStorage.setItem("produkTerakhir", "Asuransi Mobil");

    checkoutMobil.style.display = "block";
  });
}

const premiDisplay = document.getElementById("premiBayar");
const produkDisplay = document.getElementById("produkBayar");
const bayarBtn = document.getElementById("bayarBtn");

if (premiDisplay && produkDisplay) {
  const premi = localStorage.getItem("premiTerakhir") || 0;
  const produk = localStorage.getItem("produkTerakhir") || "Produk Asuransi";

  produkDisplay.textContent = produk;
  premiDisplay.textContent = "Rp " + parseInt(premi).toLocaleString();
}

if (bayarBtn) {
  bayarBtn.addEventListener("click", () => {
    alert("Pembayaran berhasil!");
    window.location.href = "history.html";
  });
}

if (bayarBtn) {
  bayarBtn.addEventListener("click", () => {
    const produk = document.getElementById("produkBayar").textContent;
    const premi = document.getElementById("premiBayar").textContent;
    const metode = document.querySelector(
      'input[name="payment"]:checked'
    ).value;

    const historiItem = {
      produk: produk,
      jenis: produk.includes("Mobil")
        ? "Mobil"
        : produk.includes("Kesehatan")
        ? "Kesehatan"
        : "Jiwa",
      tanggal: new Date().toLocaleDateString("id-ID"),
      harga: parseInt(premi.replace(/[^0-9]/g, "")) || 0,
      status: "Lunas",
      metode: metode,
    };

    const histori = JSON.parse(localStorage.getItem("histori")) || [];
    histori.push(historiItem);
    localStorage.setItem("histori", JSON.stringify(histori));
    window.location.href = "history.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("history.html")) {
    const historyBody = document.getElementById("historyBody");
    const histori = JSON.parse(localStorage.getItem("histori")) || [];

    historyBody.innerHTML = "";

    if (histori.length > 0) {
      histori.forEach((item) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${item.produk}</td>
          <td>${item.jenis}</td>
          <td>${item.tanggal}</td>
          <td>Rp ${item.harga.toLocaleString()}</td>
          <td>${item.status}</td>
        `;
        historyBody.appendChild(tr);
      });
    } else {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td colspan="5" style="text-align:center;">Belum ada histori pembelian</td>`;
      historyBody.appendChild(tr);
    }
  }
});
