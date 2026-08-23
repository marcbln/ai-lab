// Storybook overlay (chapter card + nav buttons). Classic script: global StoryUI.
class StoryUI {
  constructor(onPrev, onNext) {
    this.index = 0;
    this.onPrev = onPrev;
    this.onNext = onNext;

    this.overlay = document.getElementById("ui-overlay");
    this.indexEl = document.getElementById("chapter-index");
    this.titleEl = document.getElementById("chapter-title");
    this.deEl = document.getElementById("chapter-de");
    this.enEl = document.getElementById("chapter-en");
    this.hintEl = document.getElementById("interaction-hint");
    this.card = document.querySelector(".chapter-card");
    this.prevBtn = document.getElementById("prev-btn");
    this.nextBtn = document.getElementById("next-btn");

    this.prevBtn.addEventListener("click", () => this.onPrev());
    this.nextBtn.addEventListener("click", () => this.onNext());

    this.render(0, false);
  }

  setIndex(i) {
    this.index = i;
    this.render(i, true);
  }

  render(i, animate) {
    const ch = chapters[i];
    this.indexEl.textContent = String(i + 1);
    this.prevBtn.disabled = i === 0;
    this.nextBtn.disabled = i === chapters.length - 1;

    const apply = () => {
      this.titleEl.textContent = ch.title;
      this.deEl.textContent = ch.de;
      this.enEl.textContent = ch.en;
      this.hintEl.textContent = ch.hint;
    };

    if (animate) {
      this.card.classList.add("swap-out");
      setTimeout(() => {
        apply();
        this.card.classList.remove("swap-out");
      }, 320);
    } else {
      apply();
    }
  }
}
