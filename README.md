# 🪪 Profile Card – Stage 0 Frontend Task

A simple, accessible, and responsive **Profile Card** built using **semantic HTML**, **modern CSS**, and **vanilla JavaScript**.

This project satisfies all the Stage 0 requirements:
- Semantic HTML structure  
- Accessibility best practices  
- Responsive design (mobile, tablet, desktop)  
- Real-time clock in milliseconds  
- Dynamic avatar upload and resizing  
- Proper `data-testid` attributes for automated testing  

---

## 🚀 Live Demo

🔗 **Live Site:** [https://0xatanda.github.io/profile-card/](https://0xatanda.github.io/profile-card/)  
💻 **GitHub Repo:** [https://github.com/0xatanda/profile-card](https://github.com/0xatanda/profile-card)

---

## 📁 Project Structure
    ```json
    profile-card/
    │
    ├── index.html # Semantic HTML layout
    ├── style.css # Responsive styling using Flexbox
    └── script.js # JS for dynamic time and avatar upload



---

## ⚙️ Features

✅ **Semantic HTML:**  
Uses `<article>`, `<header>`, `<figure>`, `<section>`, and `<nav>` tags appropriately.

✅ **Accessibility:**  
- Alt text for images  
- Keyboard-focusable links  
- Proper ARIA labels  

✅ **Responsiveness:**  
Adapts layout using CSS Flexbox:
- Vertical stack on mobile  
- Side-by-side layout on tablet/desktop  

✅ **Dynamic Elements:**  
- Current UTC time in milliseconds updates every second  
- Avatar can be uploaded and automatically resized  
- Social links open in new tabs with `rel="noopener noreferrer"`

---

## 🧠 Required `data-testid` Attributes

All test IDs are included exactly as required for automated grading.

| Element | Test ID |
|----------|----------|
| Root Card | `test-profile-card` |
| User Name | `test-user-name` |
| Biography | `test-user-bio` |
| Current Time | `test-user-time` |
| Avatar Image | `test-user-avatar` |
| Social Links Container | `test-user-social-links` |
| Twitter Link | `test-user-social-twitter` |
| GitHub Link | `test-user-social-github` |
| LinkedIn Link | `test-user-social-linkedin` |
| Hobbies List | `test-user-hobbies` |
| Dislikes List | `test-user-dislikes` |

---

## 🛠️ Setup Instructions (Run Locally)

1. **Clone this repository:**
   ```bash
   git clone https://github.com/0xatanda/profile-card.git
   cd profile-card


open index.html
