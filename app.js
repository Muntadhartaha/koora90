(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Copy business email button
  const copyBtn = document.getElementById("copy-email-btn");
  const feedback = document.getElementById("copy-feedback");
  if (copyBtn && feedback) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "";
      try {
        await navigator.clipboard.writeText(email);
        feedback.textContent = "تم نسخ البريد الإلكتروني بنجاح.";
      } catch {
        window.location.href = `mailto:${email}`;
        feedback.textContent = "تم فتح تطبيق البريد الإلكتروني.";
      }
      window.setTimeout(() => {
        feedback.textContent = "";
      }, 3200);
    });
  }

  // Subtle intersection reveal for editorial blocks
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  } else {
    items.forEach((el) => el.classList.add("visible"));
  }
})();
