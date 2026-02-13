let valueDisplays= document.querySelectorAll(".num");
let interval=2000;

valueDisplays.forEach(valueDisplay =>{
    let startValue=0;
    let endValue= parseInt(valueDisplay.getAttribute('data-val'))
    console.log(endValue)

    let duration = Math.floor(interval / endValue);
    let conter =setInterval(function(){
        startValue +=2;
        valueDisplay.textContent =startValue;
        if(startValue ===endValue){
            clearInterval(conter)
        }
    })
});