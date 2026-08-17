// ==========================================
// SPICE VILLA RESTAURANT
// Premium JavaScript
// ==========================================

// Navbar Background Change on Scroll

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 80) {

        header.style.background = "#111";
        header.style.transition = "0.4s";

    } else {

        header.style.background = "rgba(0,0,0,0.65)";

    }

});

// ==========================================
// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ==========================================
// Reservation Form

const form = document.querySelector(".reservation form");

if(form){

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("🎉 Thank You!\n\nYour table has been booked successfully.");

    form.reset();

});

}

// ==========================================
// Order Button

document.querySelectorAll(".price-row button").forEach(button=>{

button.addEventListener("click",()=>{

alert("🍕 Your order has been added successfully!");

});

});

// ==========================================
// Active Navigation

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ==========================================
// Scroll To Top Button

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

document.body.appendChild(topBtn);

topBtn.className="top-btn";

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#ff9800";
topBtn.style.color="#fff";
topBtn.style.fontSize="20px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// ==========================================
// Fade Animation

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll(".menu-card,.why-box,.review-card,.gallery img").forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition="all .8s ease";

observer.observe(el);

});

// ==========================================
// Gallery Image Popup

document.querySelectorAll(".gallery img").forEach(image=>{

image.addEventListener("click",()=>{

window.open(image.src,"_blank");

});

});

// ==========================================
// Console

console.log("✅ Spice Villa Premium Website Loaded Successfully");