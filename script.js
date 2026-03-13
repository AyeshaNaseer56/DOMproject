const draggable_list = document.getElementById("draggable-list");
const check = document.getElementById("check");

let richestPeople = [
  "Elon Musk",
  "Bernard Arnault",
  "Jeff Bezos",
  "Larry Ellison",
  "Mark Zuckerberg",
  "Warren Buffett",
  "Bill Gates",
  "Larry Page",
  "Sergey Brin",
  "Steve Ballmer"
];

const listItems = [];
let dragItem = null; 
function createList() {
  [...richestPeople]
    .map(a => ({ value: a, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(a => a.value)
    .forEach((person, index) => {
      const listItem = document.createElement("li");
      listItem.setAttribute("data-index", index);
      listItem.innerHTML = `
        <span class="number">${index + 1}</span>
        <div class="draggable" draggable="true">
          <p class="person-name">${person}</p>
          <i class="fa-solid fa-grip-lines"></i>
        </div>
      `;
      listItems.push(listItem);
      draggable_list.appendChild(listItem);
    });

  addEventListeners();
}


function dragStart(e) {
  dragItem = this.closest("li");
  e.dataTransfer.effectAllowed = "move"; 
}

function dragOver(e) {
  e.preventDefault(); 
}

function dragEnter() {
  this.classList.add("over");
}

function dragLeave() {
  this.classList.remove("over");
}

function dragDrop() {
  const dropItem = this; 

  if (dragItem === dropItem) return; 
  const parent = dropItem.parentNode;
  const dragIndex = Array.from(parent.children).indexOf(dragItem);
  const dropIndex = Array.from(parent.children).indexOf(dropItem);

  if (dragIndex < dropIndex) {
    parent.insertBefore(dragItem, dropItem.nextSibling);
  } else {
    parent.insertBefore(dragItem, dropItem);  
  }

  this.classList.remove("over");


  updateNumbers();
}


function updateNumbers() {
  Array.from(draggable_list.children).forEach((li, idx) => {
    li.querySelector(".number").innerText = idx + 1;
  });
}


function checkOrder() {
  Array.from(draggable_list.children).forEach((li, idx) => {
    const personName = li.querySelector(".person-name").innerText.trim();
    if (personName !== richestPeople[idx]) {
      li.classList.add("wrong");
      li.classList.remove("right");
    } else {
      li.classList.add("right");
      li.classList.remove("wrong");
    }
  });
}


function addEventListeners() {
  const draggables = document.querySelectorAll(".draggable");
  const dragListItems = document.querySelectorAll(".draggable-list li");

  draggables.forEach(draggable => {
    draggable.addEventListener("dragstart", dragStart);
  });

  dragListItems.forEach(item => {
    item.addEventListener("dragover", dragOver);
    item.addEventListener("drop", dragDrop);
    item.addEventListener("dragenter", dragEnter);
    item.addEventListener("dragleave", dragLeave);
  });
}

createList();
check.addEventListener("click", checkOrder);