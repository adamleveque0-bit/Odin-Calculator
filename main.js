// Code.....

let textArea = document.querySelector(".output");
let calculator = document.querySelectorAll("form button");


console.log(textArea, calculator);

function Assign(){

    for(let i = 0; i < calculator.length; i++){
        calculator[i].addEventListener("click", ()=>{

            if(calculator[i].innerHTML == '=' || calculator[i].innerHTML == 'c'){
                console.log('not ready yet');
            }else{
                textArea.innerHTML += event.target.innerHTML;
            }

        });
        console.log(calculator[i].innerHTML);
}

}
function Calculate(userInput){
    let getInput;
    let regex = (['x']);
    let getFirstInt;
    let getSecondInt;
    let results;
    let getType;

    getInput = userInput.toString();

    if(getInput.includes('+')){
        console.log('ladys and gentleman we got it');
    }

    switch(getType){
        case '+':
            results = getFirstInt + getSecondInt;
            break;

        case '-':
            results = getFirstInt - getSecondInt;
            break;

        case '*':
            results = getFirstInt * getSecondInt;
            break;

        case '/':
            results = getFirstInt / getSecondInt;
            break;

        default:

    }

    //userInput.innerHTML = getInput;
}

Assign();
console.log("we are here");

calculator[14].addEventListener('click', Calculate(textArea));