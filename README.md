# DAD.OS — v∞.0 ❤️
### *A Lifetime Project Developed With Love*

> **Project:** DAD.OS  
> **Developer:** Your Daughter  
> **Department:** Computer Science  
> **Technologies:** HTML · CSS · JavaScript · Love ❤️  
> **Status:** ✅ Successfully Deployed

---

## What is this?

DAD.OS is an interactive birthday surprise website that looks and feels like a real operating system — built entirely by a Computer Science daughter for her dad.

It features:
- 🖥️ A realistic OS boot sequence
- 🔐 A PIN login screen
- 🗂️ A full desktop with clickable app icons
- 📸 An interactive photo memory gallery
- 🌳 A clickable family tree
- ⏳ Dad's life timeline with scroll animations
- 🎮 A birthday quiz game (10 questions)
- 🏆 A personalised achievement certificate
- 💌 An emotional letter with typing animation
- 🎁 A locked final surprise (unlocked by completing the quiz)
- 🎊 Confetti, heart animations, and background music support

---

## 📁 Project Structure

```
DAD-OS/
│
├── index.html          ← Main HTML file (all screens/sections)
├── style.css           ← All styles (dark OS theme, glassmorphism, animations)
├── script.js           ← All logic (boot, quiz, gallery, letter, etc.)
│
├── assets/
│   ├── images/         ← Put your photos here (see image list below)
│   └── music/
│       └── birthday.mp3  ← Put your background music here
│
└── README.md
```

---

## 🖼️ How to Add Your Photos

Place your photos in `assets/images/` with these exact filenames:

| Filename         | Used in                          |
|------------------|----------------------------------|
| `dad1.jpg`       | Gallery, Family tree (Dad popup) |
| `dad2.jpg`       | Gallery, Timeline                |
| `family1.jpg`    | Gallery, Final Surprise          |
| `memory1.jpg`    | Gallery, Timeline                |
| `memory2.jpg`    | Gallery                          |
| `memory3.jpg`    | Gallery                          |
| `memory4.jpg`    | Gallery                          |
| `mom.jpg`        | Family tree (Mom popup)          |
| `me.jpg`         | Family tree (Daughter popup)     |
| `grandpa.jpg`    | Family tree (Grandpa popup)      |
| `grandma.jpg`    | Family tree (Grandma popup)      |

> **Tip:** If a photo is missing, the gallery will show a stylish placeholder automatically — nothing will break!

---

## 🎵 How to Add Music

1. Find a background music file (e.g. a gentle birthday song, instrumental)
2. Name it `birthday.mp3`
3. Place it in `assets/music/`
4. Music will be available via the 🔇 button at the bottom-right — it will NOT autoplay (to respect browser policies)

---

## ⚙️ How to Personalise Everything

All personal content is in clearly marked sections at the **top of `script.js`**:

### 1. Change the Login PIN
```js
const CORRECT_PIN = "1234"; // ← Change to any 4-digit number
```

### 2. Edit Photo Gallery Memories
```js
const MEMORIES = [
  { src: "assets/images/dad1.jpg", caption: "My Hero", date: "Always", memory: "Your message here..." },
  // Add more memories...
];
```

### 3. Edit Family Tree Members
```js
const FAMILY_MEMBERS = {
  grandparents: [ ... ],  // Optional — set to [] to hide
  parents: [ ... ],       // Dad and Mom
  children: [ ... ]       // Add siblings here too
};
```

### 4. Edit Timeline Events
```js
const TIMELINE = [
  { era: "🌱", year: "1970s", title: "Childhood", description: "...", personal: "..." },
  // Add more milestones...
];
```

### 5. Edit Quiz Questions
```js
const QUIZ_QUESTIONS = [
  {
    question: "Your question here?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correctIndex: 2,   // 0 = A, 1 = B, 2 = C, 3 = D
    funFact: "Fun message to show after answering"
  },
  // ...
];
```

### 6. Edit the Letter
```js
const LETTER_CONTENT = {
  typedPortion: "The part that types out first...",
  fullLetter: `<p>Full HTML letter content here...</p>`
};
```

---

## 🚀 How to Deploy

### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files
3. Go to Settings → Pages → Source: `main` branch, `/ (root)`
4. Your site will be live at `https://yourusername.github.io/dad-os/`

### Option 2: Netlify (Free, Drag & Drop)
1. Go to [netlify.com](https://netlify.com)
2. Drag the entire `DAD-OS` folder onto the deploy area
3. Done! You'll get a live link instantly.

### Option 3: Just Open Locally
Simply open `index.html` in any browser — no server needed!

---

## 💡 Tips

- Test on mobile too — the site is fully responsive
- The quiz **must be completed** to unlock the Final Surprise
- The confetti only runs after the quiz is done and the surprise is opened
- All placeholder images are auto-generated — nothing will crash if a photo is missing

---

*Built with HTML, CSS, JavaScript, and an infinite amount of love. ❤️*
