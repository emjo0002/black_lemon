const burgerMenu = document.querySelector(".burger-menu");
const mainNav = document.querySelector(".main-nav");

burgerMenu.addEventListener("click", () => {
    burgerMenu.classList.toggle("active");
    mainNav.classList.toggle("active");
});


document.querySelector(".plus").addEventListener("click", function () {
  let quantityInput = document.getElementById("quantity-number");
  quantityInput.value = parseInt(quantityInput.value) + 1;
});

document.querySelector(".minus").addEventListener("click", function () {
  let quantityInput = document.getElementById("quantity-number");
  if (parseInt(quantityInput.value) > 1) {
    quantityInput.value = parseInt(quantityInput.value) - 1;
  }
});

const slider = document.querySelector(".product-slider");
const nextButton = document.querySelector(".right-arrow");
const prevButton = document.querySelector(".left-arrow");

if (slider && nextButton && prevButton) {
    nextButton.addEventListener("click", () => {
        slider.scrollBy({
            left: slider.clientWidth,
            behavior: "smooth",
        });
    });

    prevButton.addEventListener("click", () => {
        slider.scrollBy({
            left: -slider.clientWidth,
            behavior: "smooth",
        });
    });
}

document.querySelector(".add-to-cart").addEventListener("click", function () {
  const notification = document.querySelector(".cart-notification");

  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 2000);
});