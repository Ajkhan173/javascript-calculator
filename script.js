let string="";
let buttons = document.querySelectorAll(".button");
Array.from(buttons).forEach((button)=>{
    button.addEventListener('click',(e)=>{
        if(e.target.innerHTML=="="){
            string=eval(string)
             document.querySelector("input").value=string;
        }
         else if(e.target.innerHTML=="c"){
            string=""
             document.querySelector("input").value=string;
        }
          else if (e.target.innerHTML == "M+") {
      // add current display value to memory
      memory += Number(document.querySelector("input").value) || 0;
    } 
    else if (e.target.innerHTML == "M-") {
      // subtract current display value from memory
      memory -= Number(document.querySelector("input").value) || 0;
    } 
    else if (e.target.innerHTML == "MR") {
      // recall memory into display
      string = memory.toString();
      document.querySelector("input").value = string;
    } 
    else if (e.target.innerHTML == "MC") {
      // clear memory
      memory = 0;
    } 


        else{
             console.log(e.target);
         string = string + e.target.innerHTML;
        document.querySelector("input").value=string;
        }
       
    })
})