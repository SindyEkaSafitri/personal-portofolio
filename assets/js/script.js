/* ==========================================
        MOBILE NAVBAR
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navbar = document.querySelector(".navbar");

    if (!menuToggle || !navMenu) {
        console.log("Mobile navbar element tidak ditemukan.");
        return;
    }

    menuToggle.addEventListener("click", function (e) {

        e.preventDefault();
        e.stopPropagation();

        const isOpen = menuToggle.classList.toggle("active");

        navMenu.classList.toggle("active", isOpen);

        /* Paksa menu tampil */
        if (isOpen) {

            navMenu.style.display = "block";
            navMenu.style.visibility = "visible";
            navMenu.style.opacity = "1";
            navMenu.style.pointerEvents = "auto";

            if (navbar) {
                navbar.style.overflow = "visible";
            }

        } else {

            navMenu.style.display = "none";
            navMenu.style.visibility = "hidden";
            navMenu.style.opacity = "0";
            navMenu.style.pointerEvents = "none";

        }

    });



/* Tutup menu setelah klik link - khusus tampilan mobile */

const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Jangan sembunyikan navbar pada desktop
        if (window.innerWidth > 768) {
            return;
        }

        // Tutup menu hanya pada tampilan mobile
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");

        navMenu.style.display = "none";
        navMenu.style.visibility = "hidden";
        navMenu.style.opacity = "0";
        navMenu.style.pointerEvents = "none";

    });

}) ;

});

/* ==========================================
   STICKY NAVBAR
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});


/* ==========================================
   ACTIVE NAVIGATION
========================================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   SCROLL REVEAL
========================================== */

const reveals = document.querySelectorAll(

".about,.skills,.experience,.featured-project,.projects-grid,.research,.achievement,.contact"

);

function revealSection(){

    reveals.forEach(section=>{

        const top=section.getBoundingClientRect().top;

        const windowHeight=window.innerHeight;

        if(top<windowHeight-120){

            section.classList.add("show");

        }

    });

}

window.addEventListener("scroll",revealSection);

revealSection();


/* ==========================================
   COUNTER
========================================== */

const counters=document.querySelectorAll(".summary-card h3");

let started=false;

window.addEventListener("scroll",()=>{

    const achievement=document.querySelector(".achievement");

    if(!achievement) return;

    const top=achievement.getBoundingClientRect().top;

    if(top<window.innerHeight-150 && !started){

        counters.forEach(counter=>{

            const target=counter.innerText;

            const number=parseInt(target);

            if(isNaN(number)) return;

            let count=0;

            const speed=40;

            const update=()=>{

                if(count<number){

                    count++;

                    counter.innerText=count;

                    setTimeout(update,speed);

                }else{

                    counter.innerText=target;

                }

            };

            update();

        });

        started=true;

    }

});

/* ==========================================
        LOADER
========================================== */

window.addEventListener("load",()=>{

    const loader=document.getElementById("loader");

    loader.style.opacity="0";

    loader.style.visibility="hidden";

});

/* ==================================================
        PROJECT SCREENSHOT MODAL
================================================== */

const projectModal =
    document.getElementById("projectModal");

const projectModalClose =
    document.getElementById("projectModalClose");

const projectModalOverlay =
    document.querySelector(".project-modal-overlay");

const modalProjectTitle =
    document.getElementById("modalProjectTitle");

const modalProjectImage =
    document.getElementById("modalProjectImage");

const modalCurrentImage =
    document.getElementById("modalCurrentImage");

const modalTotalImages =
    document.getElementById("modalTotalImages");

const modalThumbnails =
    document.getElementById("modalThumbnails");

const modalPrev =
    document.getElementById("modalPrev");

const modalNext =
    document.getElementById("modalNext");

const screenshotButtons =
    document.querySelectorAll(".screenshot-btn");


/* ==================================================
        PROJECT SCREENSHOT DATA
================================================== */

const projectScreenshots = {

    silab: {

        title: "SILAB — Laboratory Information System",

        images: [

            "assets/images/projects/silab/01.png",

            "assets/images/projects/silab/02.png",

            "assets/images/projects/silab/03.png"

        ]

    },


    "gis-sekolah": {

        title: "Web GIS Sekolah Kota Semarang",

        images: [

            "assets/images/projects/gis-sekolah/01.png",

            "assets/images/projects/gis-sekolah/02.png",

            "assets/images/projects/gis-sekolah/03.png"

        ]

    },


    dispertan: {

        title: "Web DISPERTAN Kota Semarang",

        images: [

            "assets/images/projects/dispertan/01.png",

            "assets/images/projects/dispertan/02.png",

            "assets/images/projects/dispertan/03.png"

        ]

    }

};


/* ==================================================
        MODAL STATE
================================================== */

let currentProject = null;

let currentImageIndex = 0;


/* ==================================================
        OPEN MODAL
================================================== */

function openProjectModal(projectName) {

    const project =
        projectScreenshots[projectName];

    if (!project) {

        return;

    }


    currentProject = project;

    currentImageIndex = 0;


    modalProjectTitle.textContent =
        project.title;


    modalTotalImages.textContent =
        project.images.length;


    createThumbnails();


    updateModalImage();


    projectModal.classList.add("active");

    projectModal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.style.overflow =
        "hidden";

}


/* ==================================================
        CREATE THUMBNAILS
================================================== */

function createThumbnails() {

    modalThumbnails.innerHTML = "";


    currentProject.images.forEach(
        (image, index) => {

            const thumbnail =
                document.createElement("button");


            thumbnail.type =
                "button";


            thumbnail.className =
                "modal-thumbnail";


            thumbnail.setAttribute(
                "aria-label",
                `View screenshot ${index + 1}`
            );


            thumbnail.innerHTML = `

                <img
                    src="${image}"
                    alt="Screenshot ${index + 1}">

            `;


            thumbnail.addEventListener(
                "click",
                () => {

                    currentImageIndex =
                        index;

                    updateModalImage();

                }
            );


            modalThumbnails.appendChild(
                thumbnail
            );

        }
    );

}


/* ==================================================
        UPDATE IMAGE
================================================== */

function updateModalImage() {

    if (!currentProject) {

        return;

    }


    const image =
        currentProject.images[
            currentImageIndex
        ];


    modalProjectImage.src =
        image;


    modalProjectImage.alt =
        `${currentProject.title} screenshot ${currentImageIndex + 1}`;


    modalCurrentImage.textContent =
        currentImageIndex + 1;


    const thumbnails =
        document.querySelectorAll(
            ".modal-thumbnail"
        );


    thumbnails.forEach(
        (thumbnail, index) => {

            thumbnail.classList.toggle(
                "active",
                index === currentImageIndex
            );

        }
    );

}


/* ==================================================
        NEXT IMAGE
================================================== */

function showNextImage() {

    if (!currentProject) {

        return;

    }


    currentImageIndex++;

    if (
        currentImageIndex >=
        currentProject.images.length
    ) {

        currentImageIndex = 0;

    }


    updateModalImage();

}


/* ==================================================
        PREVIOUS IMAGE
================================================== */

function showPreviousImage() {

    if (!currentProject) {

        return;

    }


    currentImageIndex--;

    if (currentImageIndex < 0) {

        currentImageIndex =
            currentProject.images.length - 1;

    }


    updateModalImage();

}


/* ==================================================
        CLOSE MODAL
================================================== */

function closeProjectModal() {

    projectModal.classList.remove(
        "active"
    );


    projectModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.style.overflow =
        "";

}


/* ==================================================
        SCREENSHOT BUTTON
================================================== */

screenshotButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            () => {

                const projectName =
                    button.dataset.project;


                openProjectModal(
                    projectName
                );

            }
        );

    }
);


/* ==================================================
        BUTTON EVENTS
================================================== */

projectModalClose.addEventListener(
    "click",
    closeProjectModal
);


projectModalOverlay.addEventListener(
    "click",
    closeProjectModal
);


modalNext.addEventListener(
    "click",
    showNextImage
);


modalPrev.addEventListener(
    "click",
    showPreviousImage
);


/* ==================================================
        KEYBOARD EVENTS
================================================== */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            !projectModal.classList.contains(
                "active"
            )
        ) {

            return;

        }


        if (event.key === "Escape") {

            closeProjectModal();

        }


        if (event.key === "ArrowRight") {

            showNextImage();

        }


        if (event.key === "ArrowLeft") {

            showPreviousImage();

        }

    }
);

