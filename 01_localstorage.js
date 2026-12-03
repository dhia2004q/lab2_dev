// اسم المفتاح الذي نخزن تحته المهام
const STORAGE_KEY = "student_tasks";

// قراءة المهام المحفوظة
function getTasks() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data === null ? [] : JSON.parse(data);
}

// حفظ المصفوفة في LocalStorage
function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// عرض المهام على الصفحة
function renderTasks() {
  const tasks = getTasks();
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(function(task, index) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = task;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "حذف";
    deleteBtn.className = "danger";
    deleteBtn.addEventListener("click", function() {
      deleteTask(index);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// إضافة مهمة جديدة
function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") {
    alert("اكتب المهمة أولاً");
    return;
  }

  const tasks = getTasks();
  tasks.push(text);
  saveTasks(tasks);
  input.value = "";
  renderTasks();
}

// حذف مهمة واحدة
function deleteTask(index) {
  const tasks = getTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks();
}

// حذف جميع المهام
function clearAllTasks() {
  localStorage.removeItem(STORAGE_KEY);
  renderTasks();
}

document.getElementById("addBtn").addEventListener("click", addTask);
document.getElementById("clearBtn").addEventListener("click", clearAllTasks);

// عرض المهام المحفوظة عند فتح الصفحة
renderTasks();
