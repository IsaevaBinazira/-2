// 30.07.26 
document.addEventListener("DOMContentLoaded", () => {

const tabs = document.querySelectorAll(".tab_content_item");
const tabBlocks = document.querySelectorAll(".tab_content_block");
const tabsParent = document.querySelector(".tab_content_items");
let mainIndex = 0;
const showBlock = (index = 0) => {
    tabs.forEach((item, i) => item.classList.toggle('tab_content_item_active', i === index));
    tabBlocks.forEach((item, i) => item.classList.toggle('active', i === index));
}
showBlock();
setInterval(() => {
 mainIndex++;
if (mainIndex >= tabs.length) {
     mainIndex = 0;
}
showBlock(mainIndex);

}, 2000);
tabsParent.onclick = (event) => {
const selectedTab = event.target.closest('.tab_content_item');
if(!selectedTab) return;

const selectedIndex = [...tabs].indexOf(selectedTab);
showBlock(selectedIndex);
mainIndex = selectedIndex;
};


const btnNext = document.querySelector("#btn-next");
const btnPrev = document.querySelector("#btn-prev");
const card = document.querySelector(".card");

let mainId = 1;
const BASE_URL_TODOS = "https://jsonplaceholder.typicode.com/todos/";
const fetchTodos = async (id = 1) => {
    try {
        const response = await fetch(BASE_URL_TODOS + id);
        if (!response.ok) {
            throw new Error('Error network');
        }
        const data = await response.json();
        const { id: idCard, completed, title } = data;
        const color = completed ? 'green' : 'red';
        card.style.borderColor = color;
        card.innerHTML = `<p>ID - ${idCard}</p>
         <p>${title}</p> 
        <p style='color:${color}'>${completed ? "Completed" : "Not completed"}</p>`;
    } catch (error) {
        card.style.borderColor = 'red';
        card.innerHTML = `<p>Error fetching todo</p>`;
    }
};
fetchTodos();
btnNext.onclick = () => {
    mainId++;
 if (mainId > 200) {
  mainId = 1;
}

    fetchTodos(mainId);
};

btnPrev.onclick = () => {
    mainId--;
 if (mainId < 1) {
   mainId = 200;
}
 fetchTodos(mainId);
};
});