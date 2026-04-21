// btnElement = document.querySelector("#")
input1 = document.querySelector("#Input1")
input2 = document.querySelector("#Input2")
input3 = document.querySelector("#Input3")
input4 = document.querySelector("#Input4")
input5 = document.querySelector("#Input5")





function GenrateOtp(){
  otp = Math.floor((Math.random() * 9000) + 1000)
  console.log(otp)

  alert("Your otp is : " + otp)
}

function Verify(){
  let otp2 = input1.value + input2.value + input3.value + input4.value ;
  if(otp2 == otp){
    alert("Sucessfuly verified your Otp");
  }else{
    alert("Invalid Otp")
  }
}

function OnInputNext(ipNext){
 document.getElementById(ipNext).focus();
}