
let container1 =document.getElementById("select1");
let container2 = document.getElementById("select2");
let move = document.getElementById("move");
let   back= document.getElementById("back");

move.addEventListener("click",function(){
for(let i = container1.options.length-1;i>=0;i--) {
if (container1.options[i].selected){
container2.appendChild(container1.options[i]);}}
});
back.addEventListener("click", function(){
for(let i=container2.options.length -1;i>= 0;i--) {
if (container2.options[i].selected) {
container1.appendChild(container2.options[i]);
}}
}
   );
