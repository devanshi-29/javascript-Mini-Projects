const genBtn=document.querySelector("#gen-button");
const copyBtn=document.querySelector("#copy-button");
const password=document.querySelector("#password");
const passlen=document.querySelector("#pass-length");

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

genBtn.addEventListener("click",function(){
    let len=Number(passlen.value);
    let pass="";
    for(i=0;i<len;i++)
    {
       let randomidx=Math.floor(Math.random() * characters.length); 
       pass+=characters[randomidx];
    }

    password.value=pass;
});

copyBtn.addEventListener("click" , function(){
   navigator.clipboard.writeText(password.value);
   copyBtn.textContent = "Copied!";
   setTimeout(function(){
    copyBtn.textContent = "Copy";
    }, 2000);
});
