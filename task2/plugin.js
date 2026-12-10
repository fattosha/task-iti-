let box =document.getElementById("container");
let txt =document.getElementById("txt");

let btn =document.getElementById("add");

btn.addEventListener("click",function(){
let x = document.createElement("input");
x.value = txt.value;
box.appendChild(x);

let b=document.createElement("button");
b.innerHTML ="delt";
box.appendChild(b);
b.addEventListener("click", function(){
x.remove();b.remove();
});
txt.value = "";
});
