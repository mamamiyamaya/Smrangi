// Google Analytics 4
const measurementId = "G-90HL6RY2LE";

// 載入 Google Analytics
const script = document.createElement("script");
script.async = true;
script.src =
    "https://www.googletagmanager.com/gtag/js?id=" +
    measurementId;

document.head.appendChild(script);

window.dataLayer = window.dataLayer || [];

function gtag() {
    dataLayer.push(arguments);
}

gtag("js", new Date());

gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
});

// 頁尾流量統計說明
const privacyLink = document.createElement("a");

privacyLink.className = "analytics-settings";
privacyLink.textContent = "GA4 流量統計與隱私";
privacyLink.href =
    "https://policies.google.com/technologies/partner-sites?hl=zh-TW";

privacyLink.target = "_blank";
privacyLink.rel = "noopener noreferrer";

const footer = document.querySelector("footer");

if (footer) {
    footer.insertBefore(
        privacyLink,
        footer.lastElementChild
    );
}