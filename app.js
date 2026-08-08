const panels=document.querySelectorAll(".panel");

panels.forEach((panel)=>{
    panel.addEventListener("mouseover", ()=>{
    removeActiveClass();
    panel.classList.add("active");
    })
    panel.addEventListener("mouseout", ()=>{
    removeActiveClass();
    })
})

function removeActiveClass(){
    panels.forEach((panel)=>{
        panel.classList.remove("active");
    })
}