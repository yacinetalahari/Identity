const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;

    tabBtns.forEach((b) => b.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(target).classList.add("active");
  });
});

// Swap initials for real photo if profile_image.jpg exists
const avatar = document.querySelector(".avatar");
if (avatar) {
  const img = new Image();
  img.src = "profile_image.jpg";
  img.onload = () => {
    avatar.innerHTML = "";
    avatar.appendChild(img);
  };
}
