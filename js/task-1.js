const categories = document.querySelector("#categories");
const categoriesList = document.querySelectorAll(".item");

console.log(`У списку ${categoriesList.length} категорії.`);

categoriesList.forEach((item) => {
  const title = item.querySelector("h2");

  const list = item.querySelector("ul");
  const elementsCount = item.querySelectorAll("li");

  console.log(`Категорія: ${title.textContent}`);
  console.log(`Кількість елементів: ${elementsCount.length}`);
});
