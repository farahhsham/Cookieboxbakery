document.addEventListener("DOMContentLoaded", function () {
    let elements = document.querySelectorAll(".fade-in, .slide-in");

    function showElements() {
        elements.forEach((el) => {
            let position = el.getBoundingClientRect().top;
            let screenPosition = window.innerHeight / 1.3;

            if (position < screenPosition) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    }

    window.addEventListener("scroll", showElements);
    showElements();

    // === Navigasi tombol Order Now ===
    const orderBtn = document.querySelector(".order-btn");
    if (orderBtn) {
        orderBtn.addEventListener("click", function () {
            window.location.href = "katalog.html";
        });
    }
});

document.addEventListener("DOMContentLoaded", function () {
    let fadeElements = document.querySelectorAll(".fade-in, .slide-in, .hero img, .about img, .ingredients img");

    function revealOnScroll() {
        fadeElements.forEach((el) => {
            let elementTop = el.getBoundingClientRect().top;
            let windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 50) {
                if (el.classList.contains("fade-in")) {
                    el.classList.add("show");
                } else if (el.classList.contains("slide-in")) {
                    el.classList.add("show-slide");
                } else {
                    el.classList.add("show-img");
                }
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Untuk animasi langsung saat halaman dimuat
});

document.addEventListener("DOMContentLoaded", function () {
    function revealOnScroll() {
        let elements = document.querySelectorAll(".about-text, .ingredients-text, .about img, .ingredients img");
        elements.forEach((el) => {
            let position = el.getBoundingClientRect().top;
            let screenHeight = window.innerHeight;

            if (position < screenHeight - 50) {
                el.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
});

const testimonials = [
  {
    name: "Yunjin",
    country: "USA",
    stars: "⭐⭐⭐⭐",
    image: "images/customer 1.jpg",
    message: "Every bite is a little piece of heaven. Definitely ordering again!",
  },
  {
    name: "Starla",
    country: "Australia",
    stars: "⭐⭐⭐⭐⭐",
    image: "images/customer 2.jpg",
    message: "Absolutely delicious! Each cookie is perfectly baked and full of flavor.",
  },
  {
    name: "UI{Lee Ji-eun}",
    country: "Korea",
    stars: "⭐⭐⭐⭐",
    image: "images/customer 3.jpg",
    message: "Sweet, buttery, and oh-so-addictive. The best cookie box I’ve had!, i love cookie box so much",
  },
  {
    name: "Eleonara",
    country: "Canada",
    stars: "⭐⭐⭐⭐⭐",
    image: "images/customer 4.jpg",
    message: "The cookies were good, just a bit sweeter than I expected. Still, a lovely treat!",
  },
  {
    name: "Irene",
    country: "China",
    stars: "⭐⭐⭐⭐⭐",
    image: "images/customer 5.jpg",
    message: "The cookies are super tasty, always fresh and soft. The service is friendly too. A must-try!",
  }
];

let currentIndex = 0;

function updateTestimonial() {
  const nameEl = document.getElementById("name");
  const countryEl = document.getElementById("country");
  const starsEl = document.getElementById("stars");
  const messageEl = document.getElementById("message");
  const avatarList = document.getElementById("avatar-list");

  const testimonial = testimonials[currentIndex];

  // Animasi keluar
  const card = document.getElementById("testimonial-card");
  card.classList.add("fade-out");

  setTimeout(() => {
    nameEl.textContent = testimonial.name;
    countryEl.textContent = testimonial.country;
    starsEl.textContent = testimonial.stars;
    messageEl.textContent = testimonial.message;

    // Update avatar aktif
    const avatarImages = avatarList.querySelectorAll("img");
    avatarImages.forEach((img, index) => {
      img.classList.toggle("active", index === currentIndex);
    });

    // Animasi masuk
    card.classList.remove("fade-out");
    card.classList.add("fade-in");

    setTimeout(() => {
      card.classList.remove("fade-in");
    }, 300);
  }, 200);
}

function prevTestimonial() {
  currentIndex = (currentIndex === 0) ? testimonials.length - 1 : currentIndex - 1;
  updateTestimonial();
}

function nextTestimonial() {
  currentIndex = (currentIndex + 1) % testimonials.length;
  updateTestimonial();
}

document.addEventListener("DOMContentLoaded", () => {
  const avatarList = document.getElementById("avatar-list");
  testimonials.forEach((t, index) => {
    const avatar = document.createElement("img");
    avatar.src = t.image;
    avatar.alt = t.name;
    avatar.classList.add("avatar");

    // Tambahkan ukuran lebih besar & efek hover via style
    avatar.style.width = "100px";
    avatar.style.height = "100px";
    avatar.style.margin = "0 10px"; // Memberi jarak horizontal antar gambar
    avatar.style.transition = "transform 0.3s ease";
    avatar.addEventListener("mouseover", () => {
      avatar.style.transform = "scale(1.2)";
    });
    avatar.addEventListener("mouseout", () => {
      avatar.style.transform = "scale(1)";
    });

    if (index === 0) avatar.classList.add("active");
    avatar.addEventListener("click", () => {
      currentIndex = index;
      updateTestimonial();
    });
    avatarList.appendChild(avatar);
  });

  updateTestimonial();
});

document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  alert("Message successfully sent!");

  setTimeout(() => {
    alert("Thank you for your support!");
  }, 2000);

  this.reset();
});

function searchFunction(event) {
  event.preventDefault();

  const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
  const validSections = ["home", "about", "gallery", "menu", "testimonial", "contact"];

  if (keyword === "home") {
    window.location.href = "home.html"; // redirect ke file home.html
    return;
  }

  if (validSections.includes(keyword)) {
    const section = document.getElementById(keyword);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  } else {
    alert("Bagian tidak ditemukan. Coba: home, about, gallery, menu, testimonial, atau contact.");
  }

  document.getElementById("searchInput").value = "";
}

// Tambahan animasi interaktif saat hover
document.querySelectorAll(".feature-item").forEach(item => {
  item.addEventListener("mouseover", () => {
    item.style.transform = "scale(1.03)";
    item.style.transition = "0.3s ease";
  });

  item.addEventListener("mouseout", () => {
    item.style.transform = "scale(1)";
  });
});




// Scroll spy dan klik aktif menu
document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-list li a");

  // Fungsi: update link yang aktif saat scroll
  function updateActiveLink() {
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  // Jalankan saat scroll
  window.addEventListener("scroll", updateActiveLink);

  // Jalankan juga saat klik menu
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.forEach((el) => el.classList.remove("active"));
      this.classList.add("active");
    });
  });
});
