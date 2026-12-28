// 그림을 누르면 새 탭 대신 화면 안에서 크게 보여준다.
(() => {
  const box = document.createElement("dialog");
  if (!box.showModal) return;
  box.className = "zoom-box";
  box.setAttribute("aria-label", "크게 보기");
  box.innerHTML = '<button type="button">닫기</button><img alt="">';
  document.body.append(box);
  const img = box.querySelector("img");
  document.querySelectorAll("a.zoom").forEach((a) => a.addEventListener("click", (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    ev.preventDefault();
    img.src = a.href;
    img.alt = a.querySelector("img").alt;
    box.showModal();
  }));
  box.addEventListener("click", () => box.close());
})();
