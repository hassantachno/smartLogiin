let nameInput = document.getElementById("signName");
let passwordInput = document.getElementById("signPassword");
let emailInput = document.getElementById("signEmail");
let form = document.getElementById("register");
let submitButton = document.getElementById("submitButton");
let alertName = document.getElementById("alertName");
let alertEmail = document.getElementById("alertEmail");
let alertPassword = document.getElementById("PasswordAlert");
let existAlert = document.getElementById("existAlert");
let successAlert = document.getElementById("successAlert");
usersList = [];
if (localStorage.getItem("users") != null) {
  usersList = JSON.parse(localStorage.getItem("users"));
}
form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (checkAllIsValid()) {
    addUser();
  }
  clearInput();
});

function addUser() {
  let user = {
    userName: nameInput.value,
    userEmail: emailInput.value,
    userPassword: passwordInput.value,
  };
  if (alreadyExist(user)) {
    existAlert.classList.replace("d-none", "d-block");
    successAlert.classList.add("d-none");
  } else {
    usersList.push(user);
    localStorage.setItem("users", JSON.stringify(usersList));
    successAlert.classList.replace("d-none", "d-block");
    existAlert.classList.replace("d-block", "d-none");
      setTimeout(function(){
        window.location.href="../../login/login.html"
      },3000)
    console.log(usersList);
  } 
}

function alreadyExist(user) {
  for (let i = 0; i < usersList.length; i++) {
    if (usersList[i].userEmail.toLowerCase() == user.userEmail.toLowerCase()) {
      return true;
    } else {
      return false;
    }
  }
}

function checkAllIsValid() {
  if (
    validation(/^[a-zA-Z0-9]{3,}$/, nameInput, alertName) &&
    validation(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      emailInput,
      alertEmail,
    ) &&
    validation(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      passwordInput,
      alertPassword,
    )
  ) {
    return true;
  } else {
    return false;
  }
}
function validation(regex, element, alertElement) {
  let patternElement = regex;
  if (patternElement.test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    alertElement.classList.add("d-none");
    return true;
  } else {
    alertElement.classList.remove("d-none");
    element.classList.add("is-invalid");
    return false;
  }
}
function clearInput(){
  nameInput.value=""
  emailInput.value=""
  passwordInput.value=""
}