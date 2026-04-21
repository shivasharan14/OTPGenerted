ClickElement = document.getElementById("Generate")
InputValue = document.getElementById("passwordlength")
Output = document.getElementById("GenratedPass")
showpass = document.getElementById("ShowPass")


// checkboxes
IncludeNum = document.getElementById("includeNumber");
IncludeUpp = document.getElementById("includeUpp");
IncludeChar  = document.getElementById("IncludeChar");
IncludeChar2 = document.getElementById("IncludeChar2");

function GenratePass(length,chars){
    //  chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$!";
    let password  = ""
    for(let i=0;i<length;i++){
      let random = Math.floor( Math.random() * chars.length);
      password +=  chars[random]
    }
    return password;
}

// console.log(GenratePass(8))
ClickElement.addEventListener('click',()=>{
  const length = parseInt(InputValue.value)


  let chars = "abcdefghijklmnopqrstuvwxyz";
  if(IncludeNum.checked){
    chars += "0123456789"
  }

  if(IncludeUpp.checked){
    chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  }

  if(IncludeChar.value){
    chars += "@#$!";
  }

  if(IncludeChar2.value){
    chars = chars.replace(/[|1lO0]/g, "");
  }

  const pass = GenratePass(length,chars);

  Output.value = pass
  


  //progress bar  
let strengthBar = document.getElementById("stregth")

let strength  = 0

if(length >= 8) strength += 30
if(length >= 16) strength += 30

if(IncludeNum.checked) strength += 15
if(IncludeChar.checked) strength += 15
if(IncludeChar2.checked ) strength +=10

strengthBar.style.width = strength + "%"


// changing ui based on classlist
strengthBar.classList.remove("bg-danger","bg-warning","bg-success");
if(strength < 40){
 strengthBar.classList.add("bg-danger")
}else if(strength < 70){
  strengthBar.classList.add("bg-warning")
}else{
  strengthBar.classList.add("bg-success")
}
});


showpass.addEventListener('change',()=>{
  if(showpass.checked){
    Output.type = "text"
  }else{
    Output.type = "password"
  }
})

