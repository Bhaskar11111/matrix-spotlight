let text = document.querySelector("#text");
let characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()";
let inner = text.innerText;
let isAnimating=false;
let iteration = 0;
let timer=null;
let bg=false;

text.addEventListener("mouseenter", (dets) => {
    if(isAnimating) return;
    isAnimating=true;
    bg=true;
    iteration=0;
    timer= setInterval(() => {
    let effect = inner.split("").map((elem, indx) => {
        if (indx < iteration) return elem;

        return characters.split("")[Math.floor(Math.random()*characters.length)]
    }).join("");

    text.innerHTML = effect;
    if(bg) text.style.backgroundColor='#20c20e66';
    iteration++;
    
    if(iteration>inner.length)
        {
            clearInterval(timer);
            isAnimating=false;
            text.style.backgroundColor='transparent'
            bg=false;
        }
    }, 50);

});



let overlay=document.querySelector("#overlay");
let body=document.body;
addEventListener('mousemove',(dets)=>
{
    console.log(dets.clientX,dets.clientY);
    document.documentElement.style.setProperty('--x',dets.clientX+'px');
    document.documentElement.style.setProperty('--y',dets.clientY+'px');
    
})