// Code.....

let textArea = document.querySelector(".output");
let calculator = document.querySelectorAll("form button");

console.log(textArea, calculator);

function Assign(){

    for(let i = 0; i < calculator.length; i++){
        calculator[i].addEventListener("click", ()=>{
            console.log(event.target);
            console.log(calculator[i].innerHTML);
            textArea.innerHTML = event.target.innerHTML;
        });
}

}

Assign();
console.log("we are here");