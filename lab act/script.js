
class Student {
  constructor(name) {
    this.name = name;
    this.isPresent = null;
  }
}



function addStudent() {
  const input = document.getElementById("studentInput");
  const name = input.value.trim();

  // VALIDATION
  if (name === "") {
    alert("Please enter a student name");
    return;
  }

  // CREATE STUDENT OBJECT
  const student = new Student(name);

  // LOG OBJECT TO CONSOLE
  console.log(student);

  // CREATE LIST ITEM
  const li = document.createElement("li");

  // STUDENT NAME
  const nameSpan = document.createElement("span");
  nameSpan.textContent = student.name;

  // STATUS TEXT
  const statusText = document.createElement("span");
  statusText.textContent = " (No Status)";

  // BUTTON GROUP
  const btnGroup = document.createElement("div");
  btnGroup.classList.add("btn-group");

  // ==============================
  // BUTTONS
  // ==============================

  const presentBtn = document.createElement("button");
  presentBtn.textContent = "Mark Present";
  presentBtn.classList.add("present-btn");

  const absentBtn = document.createElement("button");
  absentBtn.textContent = "Mark Absent";
  absentBtn.classList.add("absent-btn");

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.classList.add("remove-btn");

  // ==============================
  // BUTTON ACTIONS
  // ==============================

  presentBtn.onclick = () => {
    student.isPresent = true;
    statusText.textContent = " (Present)";
    statusText.className = "present";
    console.log(student);
  };

  absentBtn.onclick = () => {
    student.isPresent = false;
    statusText.textContent = " (Absent)";
    statusText.className = "absent";
    console.log(student);
  };

  removeBtn.onclick = () => {
    li.remove();
  };

  // ==============================
  // APPEND ELEMENTS
  // ==============================

  li.appendChild(nameSpan);
  li.appendChild(statusText);

  btnGroup.appendChild(presentBtn);
  btnGroup.appendChild(absentBtn);
  btnGroup.appendChild(removeBtn);

  li.appendChild(btnGroup);

  document.getElementById("studentList").appendChild(li);

  // CLEAR INPUT
  input.value = "";
}