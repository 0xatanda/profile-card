function updateTime() {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  if (timeElement) {
    timeElement.textContent = new Date().toLocaleTimeString();
  }
}

updateTime();
setInterval(updateTime, 1000);


const goBackBtn = document.getElementById("goBackBtn");
if (goBackBtn) {
  goBackBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}


const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");
    const success = document.getElementById("success-message");

    success.hidden = true;

    if (!name.value.trim()) {
      document.querySelector('[data-testid="test-contact-error-name"]').textContent = "Full name is required.";
      valid = false;
    }

    if (!email.value.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) {
      document.querySelector('[data-testid="test-contact-error-email"]').textContent = "Enter a valid email address.";
      valid = false;
    }

    if (!subject.value.trim()) {
      document.querySelector('[data-testid="test-contact-error-subject"]').textContent = "Subject is required.";
      valid = false;
    }

    if (message.value.trim().length < 10) {
      document.querySelector('[data-testid="test-contact-error-message"]').textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    if (valid) {
      success.hidden = false;
      form.reset();
    }
  });
}
