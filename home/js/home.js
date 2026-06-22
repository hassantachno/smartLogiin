let userName=localStorage.getItem("userName")
console.log(userName);


let userNameHtml=document.querySelector("#userNameHtml")
userNameHtml.innerHTML=userName.toUpperCase()

let logOut=document.querySelector("#logOut")
logOut.addEventListener("click",function(){
    localStorage.removeItem("userName")
})