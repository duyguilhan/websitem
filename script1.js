document.addEventListener("DOMContentLoaded", function () {
    // 1. Navbar kaydırma efekti
    const navbar = document.getElementById("mainNav");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 2. Hero bölümü daktilo (typing) efekti
    const texts = [
        "Web tasarımına yeni başlayan bir öğrenci",
        "HTML, CSS ve Bootstrap ile modern siteler",
        "Estetik ve kullanıcı dostu arayüzler"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingEl = document.getElementById("typing-text");

    function typeEffect() {
        const currentText = texts[textIndex];
        if (!isDeleting) {
            typingEl.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(typeEffect, 1800);
                return;
            }
        } else {
            typingEl.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }
        }
        setTimeout(typeEffect, isDeleting ? 40 : 75);
    }
    typeEffect();

    // 3. Proje filtreleme
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectItems = document.querySelectorAll(".project-item");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");
            projectItems.forEach((item) => {
                if (filter === "all" || item.getAttribute("data-category") === filter) {
                    item.classList.remove("d-none");
                } else {
                    item.classList.add("d-none");
                }
            });
        });
    });

    // 4. Proje detay modal penceresi
    const modal = new bootstrap.Modal(document.getElementById("projectModal"));
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");

    document.querySelectorAll(".view-project").forEach((button) => {
        button.addEventListener("click", () => {
            modalTitle.textContent = button.getAttribute("data-title");
            modalDesc.textContent = button.getAttribute("data-desc");
            modal.show();
        });
    });

    // 5. İletişim formu gönderim bildirimi
    const form = document.getElementById("contactForm");
    const formAlert = document.getElementById("formAlert");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("ad").value.trim();

        formAlert.className = "alert alert-success mt-3 rounded-3 text-center";
        formAlert.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i>Teşekkürler <strong>${name}</strong>, mesajınız başarıyla alındı!`;
        formAlert.classList.remove("d-none");
        form.reset();

        setTimeout(() => {
            formAlert.classList.add("d-none");
        }, 4500);
    });
});