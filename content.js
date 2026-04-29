// =========================
// 📄 ENABLES COPY AND PASTE
// =========================

console.log("✅ Smart Copy/Paste Enabler Active");

document.addEventListener('contextmenu', e => e.stopPropagation(), true);
document.addEventListener('copy', e => e.stopPropagation(), true);
document.addEventListener('cut', e => e.stopPropagation(), true);
document.addEventListener('paste', e => e.stopPropagation(), true);
document.addEventListener('selectstart', e => e.stopPropagation(), true);

document.addEventListener('keydown', (e) => {
    const target = e.target;

    if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.closest(".monaco-editor")
    ) {
        return;
    }
}, true);

const style = document.createElement('style');
style.innerHTML = `
  * {
    user-select: text !important;
    -webkit-user-select: text !important;
  }
`;
document.documentElement.appendChild(style);

setInterval(() => {
    document.oncopy = null;
    document.onpaste = null;
    document.oncut = null;
    document.oncontextmenu = null;
}, 2000);

// =========================
// AUTO VIDEO SPEED AND NEXT VIDEO (GFG SPECIFIC)
// =========================

console.log("GFG Auto Bot (Optimized) Running...");

const SPEED = 2.0;
let lastTime = 0;

// 🔁 MAIN LOOP
setInterval(() => {
    let video = document.querySelector("video.vjs-tech");

    if (!video) {
        sendNotification("GFG video not detected!");
        return;
    }

    // ✅ Set playback speed
    if (video.playbackRate !== SPEED) {
        video.playbackRate = SPEED;
        console.log("Speed set to 2x");
    }

    // ✅ Force play
    if (video.paused) {
        video.play().catch(() => {
            // fallback → click play button
            let playBtn = document.querySelector(".vjs-big-play-button");
            if (playBtn) playBtn.click();
        });
    }

    // ✅ Detect stuck video
    if (video.currentTime === lastTime && !video.paused) {
        sendNotification("Video might be stuck!");
    }

    lastTime = video.currentTime;

}, 4000);



// 🎯 DETECT VIDEO END
function attachEndListener() {
    let video = document.querySelector("video.vjs-tech");

    if (!video) return;

    video.onended = () => {
        console.log("Video ended → finding next...");
        goToNextVideo();
    };
}



// 🔥 SMART NEXT VIDEO DETECTION (GFG SIDEBAR BASED)
function goToNextVideo() {

    console.log("Searching next video...");

    // ✅ METHOD 1: Sidebar active item
    let current = document.querySelector(
        "[class*='active'], [class*='current'], [class*='selected']"
    );

    if (current && current.parentElement) {
        let nextItem = current.parentElement.nextElementSibling;

        if (nextItem) {
            let nextLink = nextItem.querySelector("a");
            if (nextLink) {
                nextLink.click();
                return;
            }
        }
    }

    // ✅ METHOD 2: Find "Next" button/text
    let elements = document.querySelectorAll("button, a");

    for (let el of elements) {
        let text = el.innerText.toLowerCase();

        if (text.includes("next")) {
            el.click();
            return;
        }
    }

    // ❌ If nothing found
    sendNotification("No next video found on GFG!");
}



// 🔔 NOTIFICATION
function sendNotification(message) {
    chrome.runtime.sendMessage({
        type: "notify",
        text: message
    });
}



// =========================
// 📄 ARTICLE AUTO READER
// =========================

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function runArticleMode() {
    console.log("📄 Article Mode Running...");

    await sleep(3000);

    // Mark as Read
    const markBtn = document.querySelector("#mark_as_read_btn button");
    if (markBtn) {
        console.log("✅ Mark as Read");
        markBtn.click();
    }

    await sleep(2000);

    // Next button detection (robust)
    const nextBtn =
        document.querySelector('a[rel="next"]') ||
        document.querySelector('button[aria-label="Next"]') ||
        [...document.querySelectorAll("button, a")]
            .find(el => el.innerText.toLowerCase().includes("next"));

    if (nextBtn) {
        console.log("➡️ Next Article");
        nextBtn.click();
    } else {
        sendNotification("No next article found!");
    }
}

// =========================
// MODE DETECTION AND RUNNER
// =========================

function detectAndRun() {
    const isVideo = document.querySelector("video.vjs-tech");
    const isArticle = document.querySelector("#mark_as_read_btn");

    if (isVideo) {
        console.log("🎥 Video detected");
        attachEndListener(); // from your video code
    } 
    else if (isArticle) {
        console.log("📄 Article detected");
        runArticleMode();
    }
}

// Run multiple times (handles dynamic pages)
setTimeout(detectAndRun, 3000);
setInterval(detectAndRun, 7000);