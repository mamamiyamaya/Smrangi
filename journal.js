const filterButtons = document.querySelectorAll(".journal-filters button");
const journalEntries = document.querySelectorAll(".journal-entry");
const emptyMessage = document.querySelector("#journal-empty");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const selected = button.dataset.filter;

    // 更新目前選取的分類
    filterButtons.forEach(btn => {
      btn.setAttribute("aria-pressed", btn === button);
    });

    // 篩選活動紀錄
    let visibleCount = 0;

    journalEntries.forEach(entry => {

      const matches =
        selected === "全部" ||
        entry.dataset.category === selected;

      entry.hidden = !matches;

      if (matches) {
        visibleCount++;
      }

    });

    emptyMessage.hidden = visibleCount !== 0;

  });

});