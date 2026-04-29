# 🚀 GFG Ultimate Automation Extension

A powerful Chrome Extension to automate your learning workflow on GeeksforGeeks.

This extension intelligently handles:
- 🎥 Video lectures (auto play, speed control, next video)
- 📄 Articles (auto mark as read, navigate next)
- 📋 Copy restrictions (enable right-click & text selection)

---

## ✨ Features

### 🎥 Video Automation
- Automatically plays videos
- Sets playback speed (default: 2x)
- Detects video completion
- Navigates to next video automatically
- Detects stuck videos and sends notifications

---

### 📄 Article Automation
- Automatically clicks **"Mark as Read"**
- Navigates to the **next article**
- Works seamlessly across full course tracks

---

### 📋 Smart Copy Enabler
- Enables **right-click**
- Allows **text selection**
- Removes frontend restrictions safely
- Does **NOT break Monaco editor (code editor)**

---

## 🧠 How It Works

The extension detects page type dynamically:

- If a video is present → runs video automation  
- If an article is detected → runs article automation  
- Runs continuously for full course completion  

---

## 🛠 Tech Stack

- JavaScript (Vanilla)
- Chrome Extension APIs (Manifest V3)
- DOM Manipulation & Event Handling

---

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/gfg-automation-extension.git
