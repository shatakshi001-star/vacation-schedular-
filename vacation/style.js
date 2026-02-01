document.getElementById("addTodo").addEventListener("click", addTodo);

function addTodo(){
  const input = document.getElementById("todoInput");
  let text = input.value.trim();

  if(text === ""){
    alert("Please type a task");
    return;
  }

  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  todos.push(text);

  localStorage.setItem("todos", JSON.stringify(todos));

  input.value = "";

  loadTodos();
}
// ----------------- MULTI REMINDER SYSTEM -----------------

document.getElementById("setAlarm").addEventListener("click", addReminder);

function addReminder(){
  const alarmValue = document.getElementById("alarmTime").value;

  if(!alarmValue){
    alert("Please select a time");
    return;
  }

  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
  reminders.push(alarmValue);

  localStorage.setItem("reminders", JSON.stringify(reminders));

  document.getElementById("alarmTime").value = "";
  loadReminders();
}

function loadReminders(){
  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
  const ul = document.getElementById("reminderList");
  ul.innerHTML = "";

  reminders.forEach((time,index)=>{
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${time}</span>
      <button onclick="deleteReminder(${index})">Delete</button>
    `;

    ul.appendChild(li);
  });
}

function deleteReminder(index){
  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
  reminders.splice(index, 1);
  localStorage.setItem("reminders", JSON.stringify(reminders));
  loadReminders();
}

function checkReminders(){
  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
  const now = new Date().getTime();

  reminders.forEach((time,index)=>{
    const alarm = new Date(time).getTime();
    if(now >= alarm){

      // play sound
      document.getElementById("alarmSound").play();

      alert("⏰ Reminder Time!");

      // remove reminder after triggered
      deleteReminder(index);
    }
  });
}

// check every 10 seconds
setInterval(checkReminders, 10000);

// load reminders on start
window.onload = loadReminders;
ul.appendChild(li);
li.classList.add("fade-in");
ul.appendChild(li);
document.getElementById("alarmSound").play();
alert("⏰ Reminder Time!");
document.body.classList.add("alarm-active");

setTimeout(()=>{
  document.body.classList.remove("alarm-active");
},3000);
