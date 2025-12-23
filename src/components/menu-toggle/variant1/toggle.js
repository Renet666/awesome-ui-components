console.log("Toggle-js working");

document.querySelector(".toggle__btn").addEventListener("click", function () {
  const icon = this.querySelector(".toggle__icon");

  icon.classList.toggle("move");

  //for accessibility
  const isExpanded = icon.classList.contains("move");
  this.setAttribute("aria-expanded", isExpanded);
});
