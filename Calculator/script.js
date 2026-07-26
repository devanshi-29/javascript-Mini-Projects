const display=document.querySelector("#display");
const equalBtn=document.querySelector("#equal");
const clearBtn=document.querySelector("#clear");
const buttons=document.querySelectorAll("[data-value]");

buttons.forEach(function(button){
     button.addEventListener("click", function()
    {
        let val=button.dataset.value;

        //avoid consecutive operators
        if(button.classList.contains("operator")){
            let lastChar = display.value.slice(-1);

            if(lastChar === "+" || lastChar === "-" || 
               lastChar === "*" || lastChar === "/"){
                return;
            }
        }

        //avoid multiple decimals in display
        if(val==="." && display.value.includes("."))
            return;

        //avoid multiple decimals in same number

        if(val===".")
        {
            let lastnum=display.value.split(/[+*/-]/).pop();
            if(lastnum.includes(".")) return;
        }

        
        display.value+=val;
    });
});

clearBtn.addEventListener("click", function(){
    display.value="";
});

equalBtn.addEventListener("click",function(){
    try{
        display.value=eval(display.value);
    }
    catch{
        display.value="Error";
    }
});