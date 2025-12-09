import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
const firebaseConfig = {
    apiKey: "AIzaSyDblgzPEfWjXJ2E0THJ6C8VgxPMm7oMMJw",
    authDomain: "myproject-c2c51.firebaseapp.com",
    projectId: "myproject-c2c51",
    storageBucket: "myproject-c2c51.firebasestorage.app",
    messagingSenderId: "572051355900",
    appId: "1:572051355900:web:eb880157845e45c9e7ff79"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const booksRef = collection(db, "book1");
const form = document.getElementById("bookForm");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");
const bookList = document.getElementById("bookList");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  await addDoc(booksRef, {
    title: titleInput.value,
    author: authorInput.value,
    price: Number(priceInput.value),
    image: imageInput.value
  });
  form.reset();
});
onSnapshot(booksRef, (snapshot) => {
  bookList.innerHTML = "";
  snapshot.forEach((docSnap) => {
    const book = docSnap.data();
    const id = docSnap.id;
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.id = id;
    card.innerHTML = `
      <img src="${book.image}">
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Price: ₹${book.price}</p>

      <button class="update">Update Author</button>
      <button class="delete">Delete</button>
      <button class="view">View</button>
    `;

    bookList.appendChild(card);
  });
});
bookList.addEventListener("click", async (e) => {
  const card = e.target.closest(".card");
  if (!card) return;

  const id = card.dataset.id;
  if (e.target.classList.contains("update")) {
    const newAuthor = prompt("Enter new author:");
    if (newAuthor) {
      await updateDoc(doc(db, "book1", id), { author: newAuthor });
    }
  }
  else if (e.target.classList.contains("delete")) {
    await deleteDoc(doc(db, "book1", id));
  }
  else if (e.target.classList.contains("view")) {
    const bookTitle = card.querySelector("h3").innerText;
    const bookAuthor = card.querySelectorAll("p")[0].innerText.replace("Author: ", "");
    const bookPrice = card.querySelectorAll("p")[1].innerText.replace("Price: ₹", "");

    alert(
      `Title: ${bookTitle}\nAuthor: ${bookAuthor}\nPrice: ₹${bookPrice}`
    );
  }
});
