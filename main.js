// Code.....

// grabbing the elements needed
let textArea = document.querySelector(".output");
let calculator = document.querySelectorAll("form button");

// keeping this for troubleshooting
//console.log(textArea, calculator);

// this assigns the buttons to update the text Area
function Assign(){

    for(let i = 0; i < calculator.length; i++){
            if(calculator[i].innerHTML == '=' || calculator[i].innerHTML == 'c'){
                console.log('not ready yet');
            }else{
                calculator[i].addEventListener("click", ()=>{
                textArea.innerHTML += event.target.innerHTML;
                });
            }

        
        
}
}
// the meat and potatoes
function Calculate(userInput){

    let getInput;
    let regex = (['x']);
    let getFirstInt;
    let getSecondInt;
    let results;
    let getType;
    let holdingArray = [];

    getInput = userInput;

    if(getInput.innerHTML.includes('+')){
        
        getType = '+';
        holdingArray = getInput.innerHTML.split(getType);
        console.log(holdingArray);
        getFirstInt = parseInt(holdingArray[0]);
        getSecondInt = parseInt(holdingArray[1]);
    }else if(getInput.innerHTML.includes('-')){
        getType = '-';
        holdingArray = getInput.innerHTML.split(getType);
        console.log(holdingArray);
        getFirstInt = parseInt(holdingArray[0]);
        getSecondInt = parseInt(holdingArray[1]);
    }else if(getInput.innerHTML.includes('*')){
        getType = '*';
        holdingArray = getInput.innerHTML.split(getType);
        console.log(holdingArray);
        getFirstInt = parseInt(holdingArray[0]);
        getSecondInt = parseInt(holdingArray[1]);
    }else if(getInput.innerHTML.includes('/')){
        getType = '/';
        holdingArray = getInput.innerHTML.split(getType);
        console.log(holdingArray);
        getFirstInt = parseInt(holdingArray[0]);
        getSecondInt = parseInt(holdingArray[1]);
    }else{
        getInput.innerHTML = "you trying to break something";
    }

    switch(getType){
        case '+':
            results = getFirstInt + getSecondInt;
            getInput.innerHTML = results.toString();
            console.log(results);
            break;

        case '-':
            results = getFirstInt - getSecondInt;
            getInput.innerHTML = results.toString();
            break;

        case '*':
            results = getFirstInt * getSecondInt;
            getInput.innerHTML = results.toString();
            break;

        case '/':
            results = getFirstInt / getSecondInt;
            getInput.innerHTML = results.toString();
            break;

        default:
        
    }

    //userInput.innerHTML = getInput;
}

Assign();
calculator[14].addEventListener('click', ()=>{
    Calculate(textArea);
});
calculator[15].addEventListener('click', ()=>{
    textArea.innerHTML = '';
});