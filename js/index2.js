var InputName = document.getElementById("exampleInputName");
var InputEmail1 = document.getElementById("exampleInputEmail1");
var InputPassword1 = document.getElementById("exampleInputPassword1");
var signupbtn = document.getElementById("signupbtn");
var alertMessage = document.getElementById("alertmessage");
var usercontainer = [];

if (localStorage.getItem("users") != null) {
    usercontainer = JSON.parse(localStorage.getItem("users"));
}

function signup() {
    var data = {
        inputname: InputName.value,
        inputemail: InputEmail1.value,
        inputpassword: InputPassword1.value
    };

    if (checkempty()) {
        alertmess("All inputs required", "red");
    }
    else if (checkemailexist()) {
        alertmess("Email already exists", "red");
    }
    else {
        usercontainer.push(data);
        localStorage.setItem("users", JSON.stringify(usercontainer));
        clr();
        alertmess("Success", "green");
    }
}

function alertmess(text, color) {
    alertMessage.classList.replace("d-none", "d-block");
    alertMessage.innerHTML = text;
    alertMessage.style.color = color;
}

function clr() {
    InputName.value = "";
    InputEmail1.value = "";
    InputPassword1.value = "";
}

function checkempty() {
    return (InputName.value === "" || InputEmail1.value === "" || InputPassword1.value === "");
}

function checkemailexist() {
    for (var i = 0; i < usercontainer.length; i++) {
        if (usercontainer[i].inputemail === InputEmail1.value) {
            return true;
        }
    }
    return false;
}

signupbtn.addEventListener('click', function(e) {
    e.preventDefault();
    signup();
});