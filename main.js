const form = document.querySelector(".form");
const newBookBtn = document.querySelector(".btn");
const btnClose = document.querySelector(".icon");
const divTwo = document.querySelector(".container-two");
const divMessage = document.querySelector(".message");
const newBook = document.querySelector("#title");
const newAuthor = document.querySelector("#author");
const newPage = document.querySelector("#pages");
const inputCheck = document.querySelector(".checked");
const uList = document.querySelector(".uList");

newBookBtn.addEventListener("click", (event) => {
  divTwo.classList.remove("none");
});
btnClose.addEventListener("click", (event) => {
  divTwo.classList.add("none");
});

let getInfoBook;
let getInfoAuthor;
let getInfoPage;

newBook.addEventListener("input", (event) => {
  getInfoBook = event.target.value;
});
newAuthor.addEventListener("input", (event) => {
  getInfoAuthor = event.target.value;
});
newPage.addEventListener("input", (event) => {
  getInfoPage = event.target.value;
});

let getisRead;
inputCheck.addEventListener("click", (event) => {
  if (event.target.checked === true) {
    getisRead = true;
  } else if (event.target.checked === false) {
    getisRead = false;
  }
});

let inputValues = [];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = {
    book: getInfoBook,
    author: getInfoAuthor,
    page: getInfoPage,
    isRead: getisRead,
    id: crypto.randomUUID(),
  };
  inputValues.push(value);

  const buttonDiv = document.createElement("div");
  buttonDiv.classList.add("buttonDiv");

  const unreadBtn = document.createElement("button");
  unreadBtn.classList.add("buttons");
  unreadBtn.id = "unreadBtn";
  unreadBtn.innerHTML = `Unread`;

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("buttons");
  deleteBtn.id = "btnDelete";
  deleteBtn.innerHTML = `Delete Book`;

  const editBtn = document.createElement("button");
  editBtn.classList.add("buttons");

  editBtn.innerHTML = `Edit`;

  buttonDiv.appendChild(unreadBtn);
  buttonDiv.appendChild(deleteBtn);
  buttonDiv.appendChild(editBtn);

  const listElement = document.createElement("li");
  listElement.classList.add("list");
  listElement.id = value.id;

  const title = document.createElement("h3");
  title.innerHTML = value.book;

  const author = document.createElement("h3");
  author.innerHTML = value.author;

  const pages = document.createElement("h4");
  pages.innerHTML = value.page;

  listElement.appendChild(title);
  listElement.appendChild(author);
  listElement.appendChild(pages);
  listElement.appendChild(buttonDiv);

  uList.appendChild(listElement);
  divTwo.classList.add("none");

  form.reset();
});

uList.addEventListener("click", function (e) {
  if (e.target.id === "btnDelete") {
    const li = e.target.closest("li");

    inputValues = inputValues.filter((value) => value.id !== li.id);
    console.log(inputValues);
    li.remove();
  }

  if (e.target.id === "unreadBtn") {
    const list = e.target.closest("li");

    let taskTOupdate = inputValues.find((isRead) => isRead.id === list.id);
    taskTOupdate.isRead = !taskTOupdate.isRead;
    if (taskTOupdate.isRead) {
      e.target.textContent = "Read";
    } else {
      e.target.textContent = "Unread";
    }
  }
});
