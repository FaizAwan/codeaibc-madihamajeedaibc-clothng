/* Newsletter module. Validates the signup form (#newsletterForm) on
   any page and shows a success or error message. Works alongside
   home.js, which keeps its own handler for the home page form. */
(function () {
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showMessage(form, text, type) {
    let note = form.querySelector(".form-note");
    if (!note) {
      note = document.createElement("p");
      note.className = "form-note";
      form.appendChild(note);
    }
    note.textContent = text;
    note.classList.remove("error", "success");
    note.classList.add(type);
  }

  function bind() {
    const form = document.getElementById("newsletterForm");
    if (!form || form.dataset.bound === "1") return;
    form.dataset.bound = "1";

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input ? input.value.trim() : "";
      if (!EMAIL_PATTERN.test(email)) {
        showMessage(form, "Please enter a valid email address.", "error");
        return;
      }
      const saved = JSON.parse(localStorage.getItem("outfit_newsletter") || "[]");
      if (saved.indexOf(email) === -1) saved.push(email);
      localStorage.setItem("outfit_newsletter", JSON.stringify(saved));
      showMessage(form, "Thanks! You are subscribed.", "success");
      form.reset();
    });
  }

  window.OutfitNewsletter = { init: bind };
})();