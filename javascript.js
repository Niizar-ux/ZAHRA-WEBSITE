console.log("ZAHRA WEBSITE berhasil dijalankan!");
window.addEventListener("scroll", function(){

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }

});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", function(){

    menu.classList.toggle("active");

});
window.addEventListener("load", function(){

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(function(){

        loader.style.display = "none";

    },500);

});
const numbers = document.querySelectorAll(".num");

numbers.forEach(number => {

    const update = () => {

        const target = +number.getAttribute("data-target");
        const current = +number.innerText;

        const increment = target / 100;

        if(current < target){

            number.innerText = Math.ceil(current + increment);

            setTimeout(update,20);

        }else{

            number.innerText = target;

        }

    }

    update();

});
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function(){

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        themeButton.innerHTML = "☀️";
    }else{
        themeButton.innerHTML = "🌙";
    }

});
window.addEventListener("scroll", function(){

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrollPercent = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        scrollPercent + "%";

});