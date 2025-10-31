document.addEventListener("DOMContentLoaded", () => {
  const loginLink = document.getElementById("login-link");
  const signupLink = document.getElementById("signup-link");
  const createAccountLink = document.getElementById("create-account");
  const loginSection = document.getElementById("login-section");
  const signupSection = document.getElementById("signup-section");
  const header = document.querySelector(".header");

  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  const emailLoginInput = document.getElementById("email");
  const passwordLoginInput = document.getElementById("password");

  const nameSignupInput = document.getElementById("name");
  const emailSignupInput = document.getElementById("email-signup");
  const passwordSignupInput = document.getElementById("password-signup");

  // Atur awal tampilan
  loginSection.style.display = "none";
  signupSection.style.display = "none";

  // Transisi animasi
  const showSection = (sectionToShow, sectionToHide) => {
    sectionToHide.style.display = "none";
    sectionToShow.style.display = "flex";
    gsap.from(sectionToShow, { opacity: 0, y: 30, duration: 0.6 });
  };

  // LINK Login & Sign Up
  loginLink.addEventListener("click", (e) => {
    e.preventDefault();
    header.style.backgroundColor = "#FDCADD";
    showSection(loginSection, signupSection);
  });

  signupLink.addEventListener("click", (e) => {
    e.preventDefault();
    header.style.backgroundColor = "#FDCADD";
    showSection(signupSection, loginSection);
  });

  createAccountLink.addEventListener("click", (e) => {
    e.preventDefault();
    showSection(signupSection, loginSection);
  });

  // Logo = reset
  document.querySelector('a[href="#home.html"]')?.addEventListener("click", (e) => {
    e.preventDefault();
    header.style.backgroundColor = "#FF6295";
    loginSection.style.display = "none";
    signupSection.style.display = "none";
  });

  // LOGIN
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailInput = emailLoginInput.value.trim();
    const passwordInput = passwordLoginInput.value.trim();

    const savedEmail = localStorage.getItem("userEmail");
    const savedPassword = localStorage.getItem("userPassword");
    const savedName = localStorage.getItem("userName");

    if (!emailInput || !passwordInput) {
      alert("Harap isi email dan password!");
      return;
    }

    // Jika akun belum terdaftar
    if (!savedEmail || !savedPassword || emailInput !== savedEmail) {
      alert("Akun belum terdaftar! Silakan daftarkan akun terlebih dahulu.");

      // Arahkan ke sign up
      showSection(signupSection, loginSection);
      signupSection.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (passwordInput.length < 6) {
      alert("Password minimal 6 karakter!");
      return;
    }

    if (passwordInput !== savedPassword) {
      alert("Password salah!");
      return;
    }

    // Login berhasil
    alert("Login berhasil!");
    alert(`Halo ${savedName}, selamat datang di Cookie Box Bakery!`);
    window.location.href = "home.html";
  });

  // SIGNUP
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameSignupInput.value.trim();
    const email = emailSignupInput.value.trim();
    const password = passwordSignupInput.value.trim();

    if (!name || !email || !password) {
      alert("Silakan isi semua data!");
      return;
    }

    if (password.length < 6) {
      alert("Password minimal 6 karakter!");
      return;
    }

    // Simpan data ke localStorage
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Akun berhasil terdaftar! Silakan login untuk melanjutkan.");
    showSection(loginSection, signupSection);
    loginSection.scrollIntoView({ behavior: "smooth" });

  });
});
