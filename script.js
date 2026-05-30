let email=document.querySelector("#email");
let password=document.querySelector("#password");
let form = document.querySelector("form");
form.addEventListener("submit", function(e) {
  e.preventDefault();
     document.querySelector("#passwordError").textContent="";
        document.querySelector("#emailError").textContent="";
   const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
   let emailans= emailRegex.test(email.value);
   let passwordans=passwordRegex.test(password.value);
   let isvalid=true;
    if(!emailans){
        document.querySelector("#emailError").textContent="Invalid Email";
        document.querySelector("#emailError").style.display="initial";
        isvalid=false;
    } 
     
    if(!passwordans){
        document.querySelector("#passwordError").textContent="Password is too weak";
        document.querySelector("#passwordError").style.display="initial";
    isvalid=false;
    }
    if(isvalid){
        // document.querySelector("#resultMessage").style.display="initial";
        document.querySelector("#resultMMessage").textContent="Everything is correct";
    }  
})
