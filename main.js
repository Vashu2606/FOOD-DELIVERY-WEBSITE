/*var swiper = new Swiper(".mySwiper", {
    loop:true,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });*/

// 

var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 20,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
  loop: true
});

const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.menu-content'); // ✅ FIXED

cartIcon.addEventListener('click', () => cartTab.classList.add('cart-tab-active'));
closeBtn.addEventListener('click', () => cartTab.classList.remove('cart-tab-active'));

let productList = [];

const showCards = () => { // ✅ FIXED NAME
  cardList.innerHTML = ""; // clear before appending
  productList.forEach(product => {
    const orderCard = document.createElement('div');
    orderCard.classList.add('order-card');

    orderCard.innerHTML = `
        <div class="card-image">
          <img src="${product.image}" >
        </div>
         <h4>${product.name}</h4>
         <h4 class="price">${product.price}</h4>
         <a href="#" class="btn">Add to Cart</a>
    `;

    cardList.appendChild(orderCard);
  });
};

const initApp = () => {
  fetch('product.json')
    .then(response => response.json())
    .then(data => {
      productList = data;
      showCards(); // ✅ FIXED CALL
    })
    .catch(err => console.error("Error loading JSON:", err));
};

initApp();
