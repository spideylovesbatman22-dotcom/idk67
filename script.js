/* ======================================
   MOVIE NIGHT
   Burgundy Cinema Script
   CLEAN VERSION
====================================== */


/* =========================
   PAGE SYSTEM
========================= */

const pages = document.querySelectorAll(".page");


function showPage(id){

    pages.forEach(page=>{
        page.classList.remove("active");
    });


    const page = document.getElementById(id);

    if(page){
        page.classList.add("active");
    }

}





/* =========================
   LOADING SCREEN
========================= */


const loadingBar = document.getElementById("loading-bar");
const loadingTitle = document.getElementById("loading-title");


let loadingProgress = 0;


const loadingTimer = setInterval(()=>{


    loadingProgress += 2;


    if(loadingBar){
        loadingBar.style.width =
        loadingProgress + "%";
    }



    if(loadingProgress >= 100){


        clearInterval(loadingTimer);



        if(loadingTitle){
            loadingTitle.textContent =
            "Found one.";
        }



        setTimeout(()=>{

            showPage("intro");

        },1200);



    }



},40);





/* =========================
   YES / NO BUTTON
========================= */


const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");


const noTexts = [

"Maybe not",

"Are you sure?",

"But I picked Minions...",

"I'll buy popcorn.",

"Please? 🍿",

"Last chance."

];


let noClicks = 0;



if(noBtn && yesBtn){


noBtn.addEventListener("click",()=>{


    noClicks++;


    if(noClicks < noTexts.length){

        noBtn.textContent =
        noTexts[noClicks];

    }



    noBtn.style.transform =
    `scale(${Math.max(
        .3,
        1 - noClicks*.12
    )})`;



    yesBtn.style.transform =
    `scale(${1 + noClicks*.08})`;



    noBtn.style.position="relative";

    noBtn.style.left =
    `${Math.random()*80-40}px`;


    noBtn.style.top =
    `${Math.random()*40-20}px`;



});

}





/* =========================
   BOOKING SCREEN
========================= */


const bookingBar =
document.getElementById("booking-bar");



if(yesBtn){


yesBtn.addEventListener("click",()=>{


    showPage("booking");


    let progress = 0;



    const bookingTimer =
    setInterval(()=>{


        progress += 3;



        if(bookingBar){

            bookingBar.style.width =
            progress+"%";

        }



        if(progress >= 100){


            clearInterval(bookingTimer);



            setTimeout(()=>{

                showPage("moviePage");

            },500);



        }



    },30);



});


}

/* =========================
   MOVIE SELECTION
========================= */


let selectedMovie = "Minions";


const movieCards =
document.querySelectorAll(".movie-card");


const movieNext =
document.querySelector("#moviePage .nextBtn");



movieCards.forEach(card=>{


    card.addEventListener("click",()=>{


        movieCards.forEach(movie=>{

            movie.classList.remove("selected");

        });



        card.classList.add("selected");



        const title =
        card.querySelector("h3");



        if(title){

            selectedMovie =
            title.textContent.trim();

        }




        if(selectedMovie === "Minions"){

            bananaRain();

        }



        if(selectedMovie === "Evil Dead Burn"){


            const popup =
            document.getElementById("popupMessage");



            if(popup){


                popup.textContent =
                "💀 please no.";



                popup.classList.add("show");



                setTimeout(()=>{

                    popup.classList.remove("show");

                },2000);



            }


        }



    });


});





if(movieNext){


movieNext.addEventListener("click",()=>{


    showPage("datePage");


});


}






/* =========================
   DATE PICKER
========================= */


const datePicker =
document.getElementById("datePicker");



const dateNext =
document.querySelector("#datePage .nextBtn");



if(datePicker){


    const today =
    new Date()
    .toISOString()
    .split("T")[0];



    datePicker.min = today;


}




if(dateNext){


dateNext.addEventListener("click",()=>{


    if(!datePicker.value){


        alert("Pick a date first 🍿");

        return;

    }



    showPage("timePage");



});


}






/* =========================
   TIME SELECTION
========================= */


let selectedTime =
"12:40 PM";



const timeButtons =
document.querySelectorAll(".timeBtn");



timeButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        timeButtons.forEach(btn=>{

            btn.classList.remove("selected");

        });



        button.classList.add("selected");



        selectedTime =
        button.textContent.trim();



    });


});




const timeNext =
document.querySelector("#timePage .nextBtn");



if(timeNext){


timeNext.addEventListener("click",()=>{


    showPage("snackPage");


});


}






/* =========================
   MULTIPLE SNACKS
========================= */


let selectedSnacks = [];



const snackButtons =
document.querySelectorAll(".snackBtn");



snackButtons.forEach(snack=>{


    snack.addEventListener("click",()=>{


        snack.classList.toggle("selected");



        selectedSnacks = [];



        document
        .querySelectorAll(".snackBtn.selected")
        .forEach(item=>{


            selectedSnacks.push(
                item.textContent.trim()
            );


        });



    });


});






/* =========================
   PRINT TICKET
========================= */


const ticketBtn =
document.getElementById("ticketBtn");



if(ticketBtn){


ticketBtn.addEventListener("click",()=>{


    const ticketMovie =
    document.getElementById("ticketMovie");


    const ticketDate =
    document.getElementById("ticketDate");


    const ticketTime =
    document.getElementById("ticketTime");


    const ticketSnack =
    document.getElementById("ticketSnack");



    if(ticketMovie){

        ticketMovie.textContent =
        selectedMovie;

    }



    if(ticketDate){

        ticketDate.textContent =
        datePicker.value;

    }



    if(ticketTime){

        ticketTime.textContent =
        selectedTime;

    }




    if(ticketSnack){


        ticketSnack.textContent =
        selectedSnacks.length

        ?

        selectedSnacks.join(", ")

        :

        "No snacks 😭";


    }





    showPage("printingPage");



    const printBar =
    document.getElementById("ticketPrintBar");



    let progress = 0;



    const printer =
    setInterval(()=>{


        progress += 4;



        if(printBar){

            printBar.style.width =
            progress+"%";

        }



        if(progress >= 100){


            clearInterval(printer);



            setTimeout(()=>{


                showPage("ticketPage");


            },600);



        }



    },40);



});


}

/* =========================
   BANANA RAIN
========================= */

function bananaRain(){

    const container =
    document.getElementById("bananaContainer");

    if(!container) return;

    for(let i = 0; i < 30; i++){

        const banana =
        document.createElement("div");

        banana.className = "banana";
        banana.textContent = "🍌";

        banana.style.left =
        Math.random() * 100 + "vw";

        banana.style.fontSize =
        (20 + Math.random() * 20) + "px";

        banana.style.animationDuration =
        (3 + Math.random() * 2) + "s";

        banana.style.animationDelay =
        Math.random() + "s";

        container.appendChild(banana);

        setTimeout(()=>{

            banana.remove();

        },5000);

    }

}





/* =========================
   TICKET ENTRANCE ANIMATION
========================= */

const ticketPage =
document.getElementById("ticketPage");

const ticket =
document.querySelector(".ticket");

if(ticketPage && ticket){

    const observer =
    new MutationObserver(()=>{

        if(ticketPage.classList.contains("active")){

            ticket.style.opacity = "0";
            ticket.style.transform =
            "translateY(40px) scale(.95)";

            setTimeout(()=>{

                ticket.style.transition =
                ".6s ease";

                ticket.style.opacity = "1";

                ticket.style.transform =
                "translateY(0) scale(1)";

            },100);

        }

    });

    observer.observe(ticketPage,{
        attributes:true
    });

}





/* =========================
   ENDING PAGE
========================= */

const endingBtn =
document.getElementById("endingBtn");

if(endingBtn){

    endingBtn.addEventListener("click",()=>{

        showPage("endingPage");

    });

}





/* =========================
   ENTER KEY SHORTCUT
========================= */

document.addEventListener("keydown",(event)=>{

    if(event.key !== "Enter") return;

    const active =
    document.querySelector(".page.active");

    if(!active) return;

    const button =
    active.querySelector(
        ".nextBtn,#ticketBtn,#endingBtn"
    );

    if(button){

        button.click();

    }

});





/* =========================
   FLOATING BACKGROUND
========================= */

const background =
document.getElementById("background");

if(background){

    setInterval(()=>{

        background.animate(

        [

            {
                transform:
                "translateY(0px)"
            },

            {
                transform:
                "translateY(-10px)"
            },

            {
                transform:
                "translateY(0px)"
            }

        ],

        {

            duration:5000,

            iterations:1

        });

    },5000);

}





/* =========================
   PAGE FADE-IN
========================= */

window.addEventListener("load",()=>{

    document.body.style.opacity = "0";

    setTimeout(()=>{

        document.body.style.transition =
        ".5s ease";

        document.body.style.opacity = "1";

    },100);

});





/* =========================
   CONSOLE MESSAGE
========================= */

console.log(`
🍿 Movie Night

Built with far too much effort.

Hope she says yes. ❤️
`);