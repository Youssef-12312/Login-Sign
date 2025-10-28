let usernameInput = document.getElementById("login-username");
let passwordInput = document.getElementById("login-password");  

document.forms[0].onsubmit = function (event) {
    event.preventDefault();
    let username = false;
    let password = false;



    console.log(usernameInput.value);
    console.log(passwordInput.value.length);



    if (usernameInput.value.trim() !== "" && usernameInput.value.length >= 3) {
       username = true;
        console.log("Valid user");
    }
    if (passwordInput.value.trim() !== "" && passwordInput.value.length >= 3 && passwordInput.value.length <= 24) {
        password = true;
        console.log("Valid password");
    }



if (username === false || password === false) {
    event.preventDefault();
    alert("Please fill in all required fields.");
}
}



