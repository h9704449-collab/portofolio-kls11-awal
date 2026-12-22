const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const navLinks = [...document.querySelectorAll(".nav-link")];
const pages = [...document.querySelectorAll("main section[id]")];

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Tandai menu sesuai bagian yang sedang terlihat.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
pages.forEach(page => observer.observe(page));

document.getElementById("year").textContent = new Date().getFullYear();

// Form demo: susun email lalu buka aplikasi email pengguna.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const subject = encodeURIComponent(`Pesan portofolio dari ${name}`);
  const body = encodeURIComponent(`${message}\n\nDari: ${name}\nEmail: ${email}`);
  document.getElementById("formNote").textContent = "Aplikasi email sedang dibuka. Ganti alamat email tujuan di file index.html.";
  window.location.href = `mailto:emailkamu@example.com?subject=${subject}&body=${body}`;
});
