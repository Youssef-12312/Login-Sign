let usernameInput = document.getElementById("signup-username");
let emailInput = document.getElementById("signup-email");    
let passwordInput = document.getElementById("signup-password");  

document.forms[0].onsubmit = function (event) {
    event.preventDefault();
    let username = false;
    let password = false;
    let email = false;


    console.log(usernameInput.value);
    console.log(passwordInput.value.length);
    console.log(emailInput.value);


    if (usernameInput.value.trim() !== "" && usernameInput.value.length >= 3) {
       username = true;
        console.log("Valid user");
    } else {
        console.log("Invalid user");
    }  
    if (passwordInput.value.trim() !== "" && passwordInput.value.length >= 3 && passwordInput.value.length <= 24) {
        password = true;
        console.log("Valid password");
    }  else { 
        console.log("Invalid password");
    }
    if (emailInput.value.trim() !== "" && emailInput.value.includes("@") && emailInput.value.includes(".")) {
        email = true;
        console.log("Valid email");
    } else {
        console.log("Invalid email");
    }


if (username === false || password === false || email === false) {
    event.preventDefault();
    alert("Please fill in all required fields.");
}
}



