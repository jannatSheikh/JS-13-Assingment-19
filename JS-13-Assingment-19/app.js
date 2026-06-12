// Select Elements

let lengthInput = document.getElementById("length");
let passwordInput = document.getElementById("password");
let generateBtn = document.getElementById("generateBtn");
let copyBtn = document.getElementById("copyBtn");


// Characters

let characters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";


// Generate Password

generateBtn.addEventListener("click", () => {

    let length = lengthInput.value;

    // Validation

    if(length === "" || length < 4) {
        alert("Password length must be at least 4");
        return;
    }


    let password = "";


    for(let i = 0; i < length; i++) {

        let randomIndex =
        Math.floor(Math.random() * characters.length);

        password += characters[randomIndex];
    }


    passwordInput.value = password;

});




// Copy Password

copyBtn.addEventListener("click", () => {


    if(passwordInput.value === "") {

        alert("Generate password first");
        return;

    }


    navigator.clipboard.writeText(passwordInput.value);

    alert("Password copied successfully");

});