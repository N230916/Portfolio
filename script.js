let text="I'm Ratna";
let index=0;
function typingEffect() {
    if(index < text.length){
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typingEffect,150);
    }
}
typingEffect();