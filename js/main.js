let myname=document.querySelector(".hello .info")
let myp=document.querySelector(".flex .right")
let myimage=document.querySelector(".flex img")
let myrate=document.querySelector(".rate")

let ourSkills=document.querySelector(".about")

window.onscroll = function() {
    let value = window.scrollY;
    myimage.style.transform = `translateY(${-value * 4}px)`; 
    
    myp.style.transform=`translateX(${value * 1.1}px)`
    myrate.style.transform=`translateX(${-value * 1.1}px)`
   
    if(ourSkills){
let scrollTop=ourSkills.offsetTop;

    let scrollhight=ourSkills.offsetHeight

    let windowheight=this.innerHeight


    if(value > (scrollTop+scrollhight-windowheight - 100)){

        let allskills=document.querySelectorAll(".about .boxxs .box span")

        allskills.forEach(skill=>{
            skill.style.width=skill.dataset.progress
        })
    }
}
}

let landingPage=document.querySelector(".landing")

let landingArr=["landing-1.jpeg","landing-2.jpeg","landing-3.jpeg","landing-4.jpeg","landing-5.jpeg","landing-6.jpeg"]

setInterval(() => {
    let random=Math.floor(Math.random()*landingArr.length)

    landingPage.style.backgroundImage=`url("../images/${landingArr[random]}")`
}, 5000);

// go to the section

let links=document.querySelectorAll(".landing ul li")
let bulltes=document.querySelectorAll(".bullts li")

function scrollInto(element){

    element.forEach(li => {
    li.addEventListener("click",function(e){
        e.preventDefault();
        let section=e.currentTarget.dataset.section
        if(section){
            document.querySelector(section).scrollIntoView({
                behavior:"smooth"
            })
        }
    })
});
}
scrollInto(links)
scrollInto(bulltes)

//--------
