const data = [
  {
    id: 1,
    name: "Product 1",
    price: 10.99,
    image: "1.jpg",
    smallImg: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
  },
  {
    id: 2,
    name: "Product 2",
    price: 19.99,
    image: "1.jpg",
    smallImg: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
  },
  {
    id: 3,
    name: "Product 3",
    price: 5.99,
    image: "1.jpg",
    smallImg: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"],
  },
];

const cartContainer = document.querySelector(".cart__containe");
const detailsContainer = document.querySelector(".detail");

let cart = [];

const fetchProducts = () => {
  const products = data.map((product) => {
    return `<div class="product">
            <img src="${product.image}" alt="${product.name}" class="bigImg" />
            <div class="small-images">
              ${product.smallImg
                .map(
                  (img) =>
                    `<img src="${img}" alt="${product.name}" class="smallImg" />`
                )
                .join("")}
            </div>
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
            <a href="detail.html?id=${product.id}" class="details">details</a>
        </div>`;
  });

  cartContainer.innerHTML = products.join("");
  clickImg();
};
const clickImg = () => {
  const smallImg = document.querySelectorAll(".smallImg");
  smallImg.forEach((img) => {
    img.addEventListener("click", () => {
      const bigImg = img.closest(".product").querySelector(".bigImg");
      bigImg.src = img.src;

      smallImg.forEach((i) => i.classList.remove("active"));
      img.classList.add("active");

      bigImg.classList.add("fade-in");
      setTimeout(() => {
        bigImg.classList.remove("fade-in");
      }, 300);
    });
  });
};

fetchProducts();
