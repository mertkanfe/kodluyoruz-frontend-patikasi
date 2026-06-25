// DOM Elementlerinin Seçilmesi
const taskInput = document.querySelector("#task");
const listDOM = document.querySelector("#list");

// Sayfa yüklendiğinde Local Storage verilerini yükle
document.addEventListener("DOMContentLoaded", loadList);
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    newElement();
  }
});

// Listeye Yeni Eleman Ekleme Fonksiyonu
function newElement() {
  const inputValue = taskInput.value.trim();
  if (inputValue === "") {
    $(".toast.error").toast({ delay: 4000 });
    $(".toast.error").toast("show");
  } else {
    const li = document.createElement("li");
    li.textContent = inputValue;
    listDOM.appendChild(li);
    createCloseButton(li);
    taskInput.value = "";
    $(".toast.success").toast({ delay: 4000 });
    $(".toast.success").toast("show");
    updateLocalStorage();
  }
}

// Eleman Silme ve Yapıldı İşaretleme Fonksiyonları
listDOM.addEventListener("click", function (event) {
  // Eğer tıklanan eleman Liste Elemanı (LI) ise 'checked' sınıfını aç/kapat
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("checked");
    updateLocalStorage();
  }
});

// Her Liste Elemanına Silme (X) Butonu Ekleme Fonksiyonu
function createCloseButton(li) {
  const span = document.createElement("span");
  span.textContent = "\u00D7"; // 'x' işareti
  span.className = "close";
  li.appendChild(span);

  // Silme butonuna tıklama olayı
  span.onclick = function () {
    const div = this.parentElement;
    div.remove();
    updateLocalStorage();
  };
}

// --- LOCAL STORAGE ENTEGRASYONU ---

function updateLocalStorage() {
  const todoList = [];
  document.querySelectorAll("#list li").forEach((li) => {
    todoList.push({
      text: li.childNodes[0].textContent, // Sadece metni alır, X butonunu dahil etmez
      checked: li.classList.contains("checked"),
    });
  });
  localStorage.setItem("todos", JSON.stringify(todoList));
}

function loadList() {
  const storedTodos = localStorage.getItem("todos");

  if (storedTodos) {
    listDOM.innerHTML = "";
    const todos = JSON.parse(storedTodos);
    todos.forEach((todo) => {
      const li = document.createElement("li");
      li.textContent = todo.text;
      if (todo.checked) {
        li.classList.add("checked");
      }
      listDOM.appendChild(li);
      createCloseButton(li);
    });
  } else {
    const defaultItems = listDOM.getElementsByTagName("li");
    for (let i = 0; i < defaultItems.length; i++) {
      createCloseButton(defaultItems[i]);
    }
  }
}