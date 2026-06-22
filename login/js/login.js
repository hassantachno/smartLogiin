let loginForm = document.getElementById("loginForm");
let loginEmail = document.getElementById("loginEmail");
let loginPassword = document.getElementById("loginPassword");
let loginAlert = document.getElementById("loginAlert");
let allUsers=[]
if(localStorage.getItem("users")!=null){
   allUsers=JSON.parse(localStorage.getItem("users"))
}

loginForm.addEventListener("submit",function(e){
    e.preventDefault()
    login()
})

function login(){
    var userData={
        email:loginEmail.value,
        password:loginPassword.value
    }
    if(isLoginValid(userData)==true){
        loginAlert.classList.replace("d-block","d-none")
        window.location.href="../home/home.html"
    }
    else{
        loginAlert.classList.replace("d-none","d-block")
    }
}
function isLoginValid(userData){
    for(let i=0; i< allUsers.length ; i++){
        if(allUsers[i].userEmail.toLowerCase() == userData.email.toLowerCase() && allUsers[i].userPassword == userData.password   ){
            localStorage.setItem("userName",allUsers[i].userName)
            return true
        }       
    }
}