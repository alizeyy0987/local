let array = JSON.parse(localStorage.getItem("detail")) || [];
let showdata = document.getElementById("detail");
let editId = null;

function saveData2(){
  localStorage.setItem("detail", JSON.stringify(array));
}

function showlist22(){
  showdata.innerHTML = "";
  array.forEach((item) => {
    showdata.innerHTML += 
      `<div class="list">
        <p>${item.fname}</p>
        <p>${item.lname}</p>
        <button onclick="editData(${item.id})">edit</button>
        <button onclick="removeData(${item.id})">delete</button>
      </div>`
    ;
  });
}

function adds(){
  let input1 = document.getElementById("fname").value;
  let input2 = document.getElementById("lname").value;

  if(input1 === "" || input2 === ""){
    alert("submit your values");
    return;
  }

  if(editId === null){
    // ADD
    array.push({
      fname: input1,
      lname: input2,
      id: Math.floor(Math.random() * 999999)
    });
  } else {
    // UPDATE
    let index = array.findIndex(item => item.id === editId);
    if(index !== -1){
    array[index].fname = input1;
    array[index].lname = input2;
  }
  editId = null;
}

  saveData2();
  showlist22();

  document.getElementById("fname").value = "";
  document.getElementById("lname").value = "";
}

function removeData(id){
  array = array.filter(item => item.id !== id);
  saveData2();
  showlist22();
}

function editData(id){
  let data = array.find(item => item.id === id);
  document.getElementById("fname").value = data.fname;
  document.getElementById("lname").value = data.lname;
  editId = id;
}

// page load par data show
showlist22();