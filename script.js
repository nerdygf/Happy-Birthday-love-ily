/*
=========================================================
OUR STORY
Interactive Presentation
=========================================================
*/

"use strict";

/* ======================================================
ELEMENTS
====================================================== */

const sections = document.querySelectorAll(".section");

const startButton =
    document.getElementById("startButton");

const nextButtons =
    document.querySelectorAll(".next-button");



/* ======================================================
HELPERS
====================================================== */

function hideAllSections() {

    sections.forEach(section => {

        section.classList.add("hidden");

    });

}



function showSection(id) {

    hideAllSections();

    const section =
        document.getElementById(id);

    if (!section)
        return;

    section.classList.remove("hidden");

    section.classList.add("fade-in");

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}



/* ======================================================
START
====================================================== */

function startPresentation() {

    showSection("intro");

}



/* ======================================================
NEXT BUTTONS
====================================================== */

function initializeNavigation() {

    nextButtons.forEach(button => {

        button.addEventListener("click", () => {

            const next =
                button.dataset.next;

            showSection(next);

        });

    });

}



/* ======================================================
START BUTTON
====================================================== */

function initializeStartButton() {

    if (!startButton)
        return;

    startButton.addEventListener(

        "click",

        startPresentation

    );

}



/* ======================================================
BOOT
====================================================== */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        showSection("hero");

        initializeStartButton();

        initializeNavigation();

    }

);/* ======================================================
LIGHTBOX
====================================================== */

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const closeLightbox =
    document.getElementById("closeLightbox");

const galleryImages =
    document.querySelectorAll(".photo-card img");



/* ======================================================
OPEN
====================================================== */

function openLightbox(image){

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}



/* ======================================================
CLOSE
====================================================== */

function closeViewer(){

    lightbox.classList.remove("active");

   document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        showSection("hero");

        initializeStartButton();

        initializeNavigation();

        initializeGallery();

        preloadImages();

    }

);

    galleryImages.forEach(image=>{

        image.addEventListener("click",()=>{

            openLightbox(image);

        });

    });

}



/* ======================================================
CLOSE BUTTON
====================================================== */

if(closeLightbox){

    closeLightbox.addEventListener(

        "click",

        closeViewer

    );

}



/* ======================================================
CLICK OUTSIDE
====================================================== */

if(lightbox){

    lightbox.addEventListener(

        "click",

        event=>{

            if(event.target===lightbox){

                closeViewer();

            }

        }

    );

}



/* ======================================================
ESC KEY
====================================================== */

document.addEventListener(

    "keydown",

    event=>{

        if(event.key==="Escape"){

            closeViewer();

        }

    }

);



/* ======================================================
IMAGE PRELOAD
====================================================== */

function preloadImages(){

    galleryImages.forEach(image=>{

        const preload = new Image();

        preload.src = image.src;

    });

}/* ======================================================
TYPEWRITER LETTER
====================================================== */

const letter =
    document.getElementById("letterContent");

let letterStarted = false;

function startLetterAnimation(){

    if(!letter || letterStarted)
        return;

    letterStarted = true;

    const paragraphs =
        letter.querySelectorAll("p,h2,h3");

    paragraphs.forEach(paragraph=>{

        paragraph.dataset.text =
            paragraph.innerHTML;

        paragraph.innerHTML = "";

        paragraph.style.opacity = 1;

    });

    let index = 0;

    function writeParagraph(){

        if(index >= paragraphs.length)
            return;

        const element =
            paragraphs[index];

        const text =
            element.dataset.text;

        let character = 0;

        const interval = setInterval(()=>{

            element.innerHTML =
                text.substring(0,character);

            character++;

            if(character > text.length){

                clearInterval(interval);

                index++;

                setTimeout(
                    writeParagraph,
                    250
                );

            }

        },18);

    }

    writeParagraph();

}



/* ======================================================
SECTION CALLBACKS
====================================================== */

function onSectionChanged(id){

    if(id==="letter"){

        startLetterAnimation();

    }

}



/* ======================================================
OVERRIDE SHOWSECTION
====================================================== */

const originalShowSection =
    showSection;

showSection = function(id){

    originalShowSection(id);

    onSectionChanged(id);

};



/* ======================================================
VINYL
====================================================== */

const vinyl =
    document.querySelector(".vinyl");

function updateVinyl(){

    if(!vinyl)
        return;

    const song =
        document.getElementById("song");

    if(song.classList.contains("hidden")){

        vinyl.style.animationPlayState =
            "paused";

    }

    else{

        vinyl.style.animationPlayState =
            "running";

    }

}



/* ======================================================
SECTION OBSERVER
====================================================== */

const observer = new MutationObserver(()=>{

    updateVinyl();

});

sections.forEach(section=>{

    observer.observe(section,{

        attributes:true,

        attributeFilter:["class"]

    });

});



/* ======================================================
SMALL EFFECT
====================================================== */

document.querySelectorAll("button,a").forEach(element=>{

    element.addEventListener("mouseenter",()=>{

        element.animate(

            [

                {

                    transform:"scale(1)"

                },

                {

                    transform:"scale(1.04)"

                },

                {

                    transform:"scale(1)"

                }

            ],

            {

                duration:250

            }

        );

    });

});



/* ======================================================
BOOT COMPLETE
====================================================== */

window.addEventListener("load",()=>{

    updateVinyl();

    console.log(

        "%cOUR STORY ❤️",

        "color:#73C8FF;font-size:18px;font-weight:bold;"

    );

});