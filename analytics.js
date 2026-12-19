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