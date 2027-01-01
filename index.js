
//menu
const menuBtn = document.getElementById("menu-btn")
const hiddenMenu = document.getElementById("hidden-menu")
const hiddenMenuContainer = document.getElementById("hidden-menu-container")
const closeMenu = document.getElementById("close")

menuBtn.addEventListener("click", () => {
 menuBtn.textContent = hiddenMenuContainer.classList.add("hidden-menu");
})

closeMenu.addEventListener("click", () => {
  hiddenMenuContainer.classList.remove("hidden-menu")
})

//product slider
const products = document.getElementById("products") 
const prevBtn = document.getElementById("prev-btn") 
const nextBtn = document.getElementById("next-btn") 

nextBtn.addEventListener("click", ()=> {
  products.scrollBy({
    left: 300
  })
})

prevBtn.addEventListener("click", ()=> {
  products.scrollBy({
    left: -300
  })
})

// footer
const year = document.getElementById("year")
year.textContent = new Date().getFullYear()

