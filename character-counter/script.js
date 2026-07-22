const text=document.querySelector("#input");
const chCount=document.querySelector(".character-count");
const wordCount=document.querySelector(".word-count");

text.addEventListener("input",function(){
    let len=text.value.length;
    chCount.textContent=len; 
    let arr=text.value.split(" ");
    let words=arr.filter(function(curr){
       return curr != "" ;
    });

     wordCount.textContent=words.length;
});