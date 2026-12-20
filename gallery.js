// 攝影作品資料
const photos = [
  {
    src: "images/gallery-01.jpg",
    title: "",
    caption: "十月午後，踏了踏小溪，凸面鏡裡可愛的大家",
    date: "2026.10.10",
    settings: ""
  },
  {
    src: "images/gallery-02.jpg",
    title: "",
    caption: "早 and 晚餐，腳踏車 and 咖啡",
    date: "2026.10.10",
    settings: ""
  },
  {
    src: "images/gallery-03.jpg",
    title: "",
    caption: "雨鞋選手，揮棒打筷子",
    date: "2026.09.28",
    settings: ""
  },
  {
    src: "images/gallery-04.jpg",
    title: "",
    caption: "如夢一般",
    date: "2026.12.06",
    settings: ""
  },
  {
    src: "images/gallery-05.jpg",
    title: "",
    caption: "廚房守門員，守住這一橘",
    date: "2026.12.06",
    settings: ""
  },
  {
    src: "images/gallery-06.jpg",
    title: "",
    caption: "扶手貓曬太陽",
    date: "2026.12.06",
    settings: ""
  },
  {
    src: "images/gallery-07.jpg",
    title: "",
    caption: "體育課打羽球",
    date: "2026.10.09",
    settings: ""
  },
  {
    src: "images/gallery-08.jpg",
    title: "",
    caption: "十年大祭的天空",
    date: "2026.11.22",
    settings: ""
  },
  {
    src: "images/gallery-09.jpg",
    title: "",
    caption: "肉絲炒飯加上黑松沙士",
    date: "2026.09.28",
    settings: ""
  },
  {
    src: "images/gallery-10.jpg",
    title: "",
    caption: "小錦屏漂亮...",
    date: "2026.09.28",
    settings: ""
  },
  {
    src: "images/gallery-11.jpg",
    title: "",
    caption: "來耶一張",
    date: "2026.10.09",
    settings: ""
  },
  {
    src: "images/gallery-12.jpg",
    title: "",
    caption: "總是那麼有活力的山",
    date: "2026.09.28",
    settings: ""
  },
  {
    src: "images/gallery-13.jpg",
    title: "",
    caption: "可愛司令台，泳池籃球場",
    date: "2026.09.28",
    settings: ""
  },
  {
    src: "images/gallery-14.jpg",
    title: "",
    caption: "橘色的大同電鍋",
    date: "2026.10.09",
    settings: ""
  },
  {
    src: "images/gallery-15.jpg",
    title: "",
    caption: "另個角度的山",
    date: "2026.09.28",
    settings: ""
  },
  {
    src: "images/gallery-16.jpg",
    title: "",
    caption: "宜居宜養老",
    date: "2026.10.09",
    settings: ""
  },
  {
    src: "images/gallery-17.jpg",
    title: "",
    caption: "歲數不明的狗，車下乘涼",
    date: "2026.09.28",
    settings: ""
  },
  {
    src: "images/gallery-18.jpg",
    title: "",
    caption: "走走走走走走走走走走走",
    date: "2026.10.09",
    settings: ""
  }
];

let currentIndex = 0;
let overview = false;

const image = document.querySelector("#camera-image");
const number = document.querySelector("#photo-number");
const metadata = document.querySelector("#photo-metadata");
const title = document.querySelector("#photo-title");
const caption = document.querySelector("#photo-caption");
const placeholder = document.querySelector("#camera-placeholder");

const allButton = document.querySelector("#all-photos");
const photoGrid = document.querySelector("#photo-grid");
const singlePhoto = document.querySelector(".camera-photo");
const galleryCaption = document.querySelector(".gallery-caption");

const prevButton = document.querySelector("#prev-photo");
const nextButton = document.querySelector("#next-photo");

// 顯示單張照片
function showPhoto() {
  const photo = photos[currentIndex];

  image.hidden = true;
  placeholder.hidden = false;
  placeholder.textContent = "照片載入中";

  image.onload = () => {
    image.hidden = false;
    placeholder.hidden = true;
  };

  image.onerror = () => {
    image.hidden = true;
    placeholder.textContent = "照片待加入";
  };

  image.src = photo.src;
  image.alt = photo.title;

  number.textContent =
    String(currentIndex + 1).padStart(2, "0") +
    " / " +
    String(photos.length).padStart(2, "0");

  title.textContent = photo.title;
  caption.textContent = photo.caption;

  metadata.textContent =
    [photo.date, photo.settings]
      .filter(Boolean)
      .join(" · ");
}

// 建立全部照片縮圖
function createPhotoGrid() {

  photos.forEach((photo, index) => {

    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-thumbnail";
    button.setAttribute("aria-label", photo.title);

    const thumbnail = document.createElement("img");
    thumbnail.alt = photo.title;
    thumbnail.src = photo.src;

    const label = document.createElement("span");
    label.className = "thumbnail-number";
    label.textContent = String(index + 1).padStart(2, "0");

    thumbnail.onerror = () => {
      thumbnail.hidden = true;
    };

    button.append(thumbnail, label);

    button.addEventListener("click", () => {
      currentIndex = index;
      setOverview(false);
    });

    photoGrid.appendChild(button);

  });
}

// 切換單張與總覽模式
function setOverview(isOverview) {

  overview = isOverview;

  singlePhoto.hidden = overview;
  photoGrid.hidden = !overview;
  galleryCaption.hidden = overview;
  metadata.hidden = overview;

  prevButton.disabled = overview;
  nextButton.disabled = overview;

  allButton.textContent = overview ? "BACK" : "ALL";
  allButton.setAttribute("aria-expanded", overview);

  if (overview) {
    number.textContent = photos.length + " PHOTOS";
  } else {
    showPhoto();
  }
}

allButton.addEventListener("click", () => {
  setOverview(!overview);
});

// 上一張
function previousPhoto() {
  currentIndex =
    (currentIndex - 1 + photos.length) % photos.length;

  showPhoto();
}

// 下一張
function nextPhoto() {
  currentIndex =
    (currentIndex + 1) % photos.length;

  showPhoto();
}

prevButton.addEventListener("click", previousPhoto);
nextButton.addEventListener("click", nextPhoto);

// 鍵盤操作
document.addEventListener("keydown", event => {

  if (overview) return;

  if (event.key === "ArrowLeft") {
    previousPhoto();
  }

  if (event.key === "ArrowRight") {
    nextPhoto();
  }

});

// 初始設定
createPhotoGrid();
showPhoto();