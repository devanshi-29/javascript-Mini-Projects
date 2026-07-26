const hours=document.querySelector("#hours");
const minutes=document.querySelector("#minutes");
const seconds=document.querySelector("#seconds");
const ampm=document.querySelector("#ampm");

setInterval(function(){
   const now=new Date();
   hours.textContent=now.getHours();
   minutes.textContent=now.getMinutes();
   seconds.textContent=now.getSeconds();

   let m=String(now.getMinutes());  //5-->05
   m=m.padStart(2,"0");
   minutes.textContent = m;

   let s=String(now.getSeconds());  //5-->05
   s=s.padStart(2,"0");
   seconds.textContent = s;

   let period;
   if(now.getHours()>=12) period="PM";
   else period="AM";

   ampm.textContent=period;


},1000);

