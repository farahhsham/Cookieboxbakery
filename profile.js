document.addEventListener("DOMContentLoaded", () => {
  // Cek login
  if (!localStorage.getItem("userEmail")) {
    alert("Silakan login terlebih dahulu.");
    window.location.href = "index.html";
    return;
  }

  // Ambil elemen tampilan
  const viewName = document.getElementById("viewName");
  const viewEmail = document.getElementById("viewEmail");
  const viewPhone = document.getElementById("viewPhone");
  const viewAddress = document.getElementById("viewAddress");
  const passwordInput = document.getElementById("password");

  // Ambil elemen form edit
  const editName = document.getElementById("editName");
  const editEmail = document.getElementById("editEmail");
  const editPhone = document.getElementById("editPhone");
  const editAddress = document.getElementById("editAddress");
  const editPassword = document.getElementById("editPassword");

  const editBtn = document.getElementById("editBtn");
  const saveBtn = document.getElementById("saveBtn");
  const cancelBtn = document.getElementById("cancelBtn");
  const viewMode = document.getElementById("viewMode");
  const editMode = document.getElementById("editMode");
  const profileTitle = document.getElementById("profileTitle");

  // Ambil data dari localStorage
  const name = localStorage.getItem("userName") || "User name";
  const email = localStorage.getItem("userEmail") || "user@example.com";
  const phone = localStorage.getItem("userPhone") || "";
  const address = localStorage.getItem("userAddress") || "";
  const password = localStorage.getItem("userPassword") || "";

  // Tampilkan ke tampilan baca
  viewName.textContent = name;
  viewEmail.textContent = email;
  viewPhone.textContent = phone;
  viewAddress.innerHTML = address.replace(/\n/g, "<br>");
  passwordInput.value = password;

  // Tampilkan juga di form edit
  editName.value = name;
  editEmail.value = email;
  editPhone.value = phone;
  editAddress.value = address;
  editPassword.value = password;

  // Tombol Edit
  editBtn.addEventListener("click", () => {
    viewMode.style.display = "none";
    editMode.style.display = "block";
    profileTitle.textContent = "Edit Profile";
    editMode.scrollIntoView({ behavior: "smooth" });
  });

  // Tombol Cancel
  cancelBtn.addEventListener("click", () => {
    editMode.style.display = "none";
    viewMode.style.display = "block";
    profileTitle.textContent = "Profile";
  });

  // Tombol Save
  saveBtn.addEventListener("click", () => {
    const newName = editName.value.trim();
    const newEmail = editEmail.value.trim();
    const newPhone = editPhone.value.trim();
    const newAddress = editAddress.value.trim();
    const newPassword = editPassword.value.trim();

    localStorage.setItem("userName", newName);
    localStorage.setItem("userEmail", newEmail);
    localStorage.setItem("userPhone", newPhone);
    localStorage.setItem("userAddress", newAddress);
    localStorage.setItem("userPassword", newPassword);

    viewName.textContent = newName;
    viewEmail.textContent = newEmail;
    viewPhone.textContent = newPhone;
    viewAddress.innerHTML = newAddress.replace(/\n/g, "<br>");
    passwordInput.value = newPassword;

    editMode.style.display = "none";
    viewMode.style.display = "block";
    profileTitle.textContent = "Profile";
  });

  // Toggle password view
  document.getElementById("togglePassword").addEventListener("click", function () {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    this.textContent = type === "password" ? "👁️" : "🙈";
  });

  // Toggle password edit
  document.getElementById("toggleEditPassword").addEventListener("click", function () {
    const type = editPassword.getAttribute("type") === "password" ? "text" : "password";
    editPassword.setAttribute("type", type);
    this.textContent = type === "password" ? "👁️" : "🙈";
  });

  // Arahkan tombol login ke login page
  document.getElementById("loginBtn").addEventListener("click", () => {
    window.location.href = "index.html#login";
  });
});

if (editBtn) {
  editBtn.addEventListener("click", () => {
    viewMode.style.display = "none";
    editMode.style.display = "block";
    profileTitle.textContent = "Edit Profile";
    editMode.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
const profileInput = document.getElementById('editProfileInput');
const profilePreview = document.getElementById('editProfilePreview');

profileInput.addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      profilePreview.src = e.target.result;

      // Simpan sementara ke localStorage (jika tidak pakai server)
      localStorage.setItem('profilePicture', e.target.result);
    };
    reader.readAsDataURL(file);
  }
});
const fileInput = document.getElementById("editProfileInput");
const customUploadBtn = document.getElementById("customUploadBtn");
const previewImage = document.getElementById("editProfilePreview");

customUploadBtn.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      previewImage.src = e.target.result;
      localStorage.setItem("profilePicture", e.target.result);
    };
    reader.readAsDataURL(file);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // ... kode awal ...

  // Muat foto profil dari localStorage kalau ada
  const savedProfilePic = localStorage.getItem("profilePicture");
  if (savedProfilePic) {
    previewImage.src = savedProfilePic;
  } else {
    previewImage.src = "default-profile.png";
  }

  // ... kode lainnya ...
});

saveBtn.addEventListener("click", () => {
  // Ambil data baru dan lama
  const newName = editName.value.trim();
  const newEmail = editEmail.value.trim();
  const newPhone = editPhone.value.trim();
  const newAddress = editAddress.value.trim();
  const newPassword = editPassword.value.trim();

  const oldName = localStorage.getItem("userName") || "";
  const oldEmail = localStorage.getItem("userEmail") || "";
  const oldPassword = localStorage.getItem("userPassword") || "";

  // Simpan data baru
  localStorage.setItem("userName", newName);
  localStorage.setItem("userEmail", newEmail);
  localStorage.setItem("userPhone", newPhone);
  localStorage.setItem("userAddress", newAddress);
  localStorage.setItem("userPassword", newPassword);

  // Jika data selain foto berubah, hapus foto profil
  if (newName !== oldName || newEmail !== oldEmail || newPassword !== oldPassword) {
    localStorage.removeItem("profilePicture");
    previewImage.src = "default-profile.png";
  }

  // Update tampilan
  viewName.textContent = newName;
  viewEmail.textContent = newEmail;
  viewPhone.textContent = newPhone;
  viewAddress.innerHTML = newAddress.replace(/\n/g, "<br>");
  passwordInput.value = newPassword;

  editMode.style.display = "none";
  viewMode.style.display = "block";
  profileTitle.textContent = "Profile";
});

