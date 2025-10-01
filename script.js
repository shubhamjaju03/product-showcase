let products = {
  data: [
    {
      productName: "Regular White T-Shirt",
      category: "Topwear",
      price: "30",
      image: "https://caslay.in/cdn/shop/files/4M6A7474.jpg?v=1755496345&width=1946",
    },
    {
      productName: "Beige Short Skirt",
      category: "Bottomwear",
      price: "49",
      image: "https://product-images-cdn.liketoknow.it/jkMDWlDUGMImdAlULDL.hBFy45S3uRkRjjUi8sMlKaDnU6X5eJTWnxyN_UPlxgXf2hbazURyPbZ4bPH2TtmTtPsLWI18UOPKEypA4PWY40AYeaXaBcU1jRFiBRrxxxNuOdWDdJO90TIxJn4f6seenrrRYa7TWR8fp7usd5p3s28vS5h_uuD35Gdhwxs-?v=0&auto=format&fm=webp&w=450&q=80&dpr=2.625",
    },
    {
      productName: "Sporty SmartWatch",
      category: "Watch",
      price: "99",
      image: "https://m.media-amazon.com/images/I/614pTKzcPiL.jpg",
    },
    {
      productName: "Basic Knitted Top",
      category: "Topwear",
      price: "29",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmpBCztAoQHUtd_MDMqEQ_jfe1aqi-PX_NGw&s",
    },
    {
      productName: "Black Leather Jacket",
      category: "Jacket",
      price: "129",
      image: "https://5.imimg.com/data5/SELLER/Default/2022/10/KT/OU/SV/149755292/leather.jpg",
    },
    {
      productName: "Stylish Pink Trousers",
      category: "Bottomwear",
      price: "89",
      image: "https://5.imimg.com/data5/SELLER/Default/2023/9/345982955/PG/MW/IX/964675/2-500x500.jpg",
    },
    {
      productName: "Brown Men's Jacket",
      category: "Jacket",
      price: "189",
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80",
    },
    {
      productName: "Comfy Gray Pants",
      category: "Bottomwear",
      price: "49",
      image: "data:image/jpeg;base64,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",
    },
  ],
};

// Product Generation
for (let i of products.data) {
  let card = document.createElement("div");
  card.classList.add("card", i.category, "hide");
  let imgContainer = document.createElement("div");
  imgContainer.classList.add("image-container");
  let image = document.createElement("img");
  image.setAttribute("src", i.image);
  imgContainer.appendChild(image);
  card.appendChild(imgContainer);
  let container = document.createElement("div");
  container.classList.add("container");
  let name = document.createElement("h5");
  name.classList.add("product-name");
  name.innerText = i.productName.toUpperCase();
  container.appendChild(name);
  let price = document.createElement("h6");
  price.innerText = "$" + i.price;
  container.appendChild(price);

  card.appendChild(container);
  document.getElementById("products").appendChild(card);
}

function filterProduct(value) {
  let buttons = document.querySelectorAll(".button-value");
  buttons.forEach((button) => {
    if (value.toUpperCase() == button.innerText.toUpperCase()) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });

  let elements = document.querySelectorAll(".card");
  elements.forEach((element) => {
    if (value == "all") {
      element.classList.remove("hide");
    } else {
      if (element.classList.contains(value)) {
        element.classList.remove("hide");
      } else {
        element.classList.add("hide");
      }
    }
  });
}

// Search Functionality
document.getElementById("search").addEventListener("click", () => {
  let searchInput = document.getElementById("search-input").value;
  let elements = document.querySelectorAll(".product-name");
  let cards = document.querySelectorAll(".card");

  elements.forEach((element, index) => {
    if (element.innerText.includes(searchInput.toUpperCase())) {
      cards[index].classList.remove("hide");
    } else {
      cards[index].classList.add("hide");
    }
  });
});

// Display all products on page load
window.onload = () => {
  filterProduct("all");
};
