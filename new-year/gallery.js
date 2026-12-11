const winterGallery = document.querySelector("main");
const winterImageDialog = document.querySelector("#winter-image-dialog");
const winterImage = winterImageDialog.querySelector(".winter-image-dialog__picture");
const winterCaption = winterImageDialog.querySelector("#winter-image-caption");
let winterImageTrigger;

winterGallery.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-winter-image]");
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  if (typeof winterImageDialog.showModal !== "function") return;
  event.preventDefault();
  winterImageTrigger = link;
  winterImage.src = link.href;
  winterCaption.textContent = link.dataset.winterImage;
  winterImageDialog.showModal();
});

winterImageDialog.addEventListener("click", (event) => {
  if (event.target === winterImageDialog) winterImageDialog.close();
});

winterImageDialog.addEventListener("close", () => {
  winterImage.removeAttribute("src");
  winterImageTrigger?.focus({ preventScroll: true });
});

const winterDungeonNotice = document.querySelector("#winter-dungeon-notice");
const winterDungeonNoticeButton = document.querySelector("#winter-dungeon-notice-button");

winterDungeonNoticeButton?.addEventListener("click", () => winterDungeonNotice.showModal());
