// 攝影作品資料
const photos = [
  {
    src: "images/gallery-01.jpg",
    title: "第一張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-02.jpg",
    title: "第二張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-03.jpg",
    title: "第三張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-04.jpg",
    title: "第四張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-05.jpg",
    title: "第五張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-06.jpg",
    title: "第六張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-07.jpg",
    title: "第七張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-08.jpg",
    title: "第八張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-09.jpg",
    title: "第九張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-10.jpg",
    title: "第十張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-11.jpg",
    title: "第十一張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-12.jpg",
    title: "第十二張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-13.jpg",
    title: "第十三張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-14.jpg",
    title: "第十四張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-15.jpg",
    title: "第十五張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-16.jpg",
    title: "第十六張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-17.jpg",
    title: "第十七張照片",
    caption: "",
    date: "",
    settings: ""
  },
  {
    src: "images/gallery-18.jpg",
    title: "第十八張照片",
    caption: "",
    date: "",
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