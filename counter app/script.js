const resetBtn=document.querySelector("#reset");
const incBtn=document.querySelector("#increase");
const decBtn=document.querySelector("#decrease");
const count=document.querySelector("#count");

incBtn.addEventListener("click",function(){
   let currcount=Number(count.textContent);
   currcount++;
   count.textContent=currcount;
});

decBtn.addEventListener("click",function(){
   let currcount=Number(count.textContent);
   currcount--;
   count.textContent=currcount;
});

resetBtn.addEventListener("click",function(){
   count.textContent=0;
});