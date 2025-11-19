// Random Password Generator Script


function generatePAssword(len, uselowercase, useuppercase,usenumbers, usespecialchars){
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '0123456789';
    const specialChars = '!@#$%^&*()_+[]{}|;:,.<>?';

    let allchars = "";
    let password =""
    allchars += uselowercase ? lowercaseChars : "";
    allchars += useuppercase ? uppercaseChars : "";
    allchars += usenumbers ? numberChars : "";
    allchars += usespecialchars ? specialChars : "";

    if (allchars.length === 0) {
        return "Please select at least one character type.";
    }
    else if(len < 8 || len > 18){
        return "Enter a valid length"
    }

    else{
        for (let i = 0; i < len; i++) {
            const randomIndex = Math.floor(Math.random() * allchars.length);
            password += allchars[randomIndex];
        }
        return password;
    }
}



const uppercase = document.querySelector("#uppercase");
const lowercase = document.querySelector("#lowercase");
const numbers = document.querySelector("#numbers");
const specialchars = document.querySelector("#specialcharacter");
const inputLength = document.querySelector("#length");
const generateBtn = document.querySelector(".btn");
const passwordDisplay = document.querySelector(".generatedpassword");

generateBtn.addEventListener("click", ()=>{
    const useuppercase = uppercase.checked;
    const uselowercase = lowercase.checked;
    const usenumbers = numbers.checked;
    const usespecialchars = specialchars.checked;
    const len = parseInt(inputLength.value);

    const password = generatePAssword(
        len,
        uselowercase,
        useuppercase,
        usenumbers,
        usespecialchars
    );

    passwordDisplay.textContent = password;
});