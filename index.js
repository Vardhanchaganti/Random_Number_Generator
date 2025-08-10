const submit = document.getElementById("submit");
const randomNumber1 = document.getElementById("randomNumber1");
const randomNumber2 = document.getElementById("randomNumber2");
const randomNumber3 = document.getElementById("randomNumber3");

submit.onclick = function(){
    randomNumber1.textContent = Math.floor((Math.random()*6))+1;
    randomNumber2.textContent = Math.floor((Math.random()*6))+1;
    randomNumber3.textContent = Math.floor((Math.random()*6))+1;
}