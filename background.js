chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "notify") {
        chrome.notifications.create({
            type: "basic",
            iconUrl: "icon.png",
            title: "GFG Bot",
            message: msg.text
        });
    }
});