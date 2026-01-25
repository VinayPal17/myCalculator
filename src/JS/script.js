const inputText = document.getElementById('textInput');
const opInfo = document.getElementById('opInfo');

let hideTimer;

function adjustFontSize() {
    const maxChars = 9;
    const baseSize = 4;   // rem (≈ text-6xl)
    const minSize = 1.8;  // smallest readable size

    const length = inputText.value.length;

    if (length <= maxChars) {
        inputText.style.fontSize = `${baseSize}rem`;
    } else {
        const scale = baseSize - (length - maxChars) * 0.25;
        inputText.style.fontSize = `${Math.max(scale, minSize)}rem`;
    }
}


function insertOperator(op) {
    
       let insertedValue = inputText.value;
       let  insertedValueLength = insertedValue.length;
       let lastChar = insertedValue.charAt(insertedValueLength - 1);

       if(insertedValue === '') return;

       if (lastChar == '+' || lastChar == '-' || lastChar == '*' || lastChar == '/') {
         opInfo.classList.remove('opacity-0');

         clearTimeout(hideTimer);

         hideTimer = setTimeout(() => {
            opInfo.classList.add('opacity-0');
         },2000);

        }else{
        opInfo.classList.add('opacity-0');
        inputText.value += op;
        adjustFontSize();
       }
    
}

function equalTo(){
    if (inputText.value === '') {
        inputText.value = '';
    }else{
        inputText.value = eval(inputText.value);
        adjustFontSize();
    }
}

// const myName = "Ram";
// console.log(myName);

// const lastChar = myName.charAt(myName.length - 1)
// console.log(lastChar);

// let insertedValue = inputText.value;
// console.log(insertedValue);