
// TODO LIST

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

function showTasks(){

let list=document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

li.innerHTML=
task+
` <button onclick="deleteTask(${index})">X</button>`;

list.appendChild(li);

});

}

function addTask(){

let input=document.getElementById("taskInput");

if(input.value==="") return;

tasks.push(input.value);

localStorage.setItem("tasks",JSON.stringify(tasks));

input.value="";

showTasks();

}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem("tasks",JSON.stringify(tasks));

showTasks();

}

showTasks();



// PRODUCTS

let products=[

{name:"Laptop",category:"electronics",price:50000},

{name:"Headphones",category:"electronics",price:2000},

{name:"T-Shirt",category:"clothes",price:800},

{name:"Jeans",category:"clothes",price:1500}

];


function displayProducts(list){

let container=document.getElementById("productContainer");

container.innerHTML="";

list.forEach(p=>{

let div=document.createElement("div");

div.className="product";

div.innerHTML=

`<h3>${p.name}</h3>
<p>Category: ${p.category}</p>
<p>Price: ₹${p.price}</p>`;

container.appendChild(div);

});

}

displayProducts(products);



function filterProducts(){

let category=document.getElementById("categoryFilter").value;

if(category==="all"){

displayProducts(products);

}else{

displayProducts(products.filter(p=>p.category===category));

}

}


function sortProducts(){

let option=document.getElementById("priceSort").value;

let sorted=[...products];

if(option==="low") sorted.sort((a,b)=>a.price-b.price);

if(option==="high") sorted.sort((a,b)=>b.price-a.price);

displayProducts(sorted);

}



function submitForm(e){

e.preventDefault();

alert("Message Sent Successfully!");

}