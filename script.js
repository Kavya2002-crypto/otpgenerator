function otp(){
    let inputemail = document.getElementById('email').value
    console.log(inputemail);
    
    let inputpassword = document.getElementById('password').value
    console.log(inputpassword);
    if(inputemail.trim() =="" || inputpassword.trim() ==""){
        alert("please fill the from");
        return;
    }else{
        let otp = Math.floor(Math.random() * 10000) + 1;
        console.log(otp);
        alert(`Your otp is ${otp}`)
    }
}