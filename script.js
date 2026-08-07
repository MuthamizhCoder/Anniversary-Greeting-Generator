// =======================================
// Anniversary Greeting Generator
// Developed by M. Muthamizh Selvi
// =======================================

// Theme Toggle

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const icon = themeToggle.querySelector("i");

    if (document.body.classList.contains("dark-mode")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        localStorage.setItem("theme", "dark");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        localStorage.setItem("theme", "light");

    }

});

// Load Saved Theme

window.addEventListener("load", function () {

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");

        const icon = themeToggle.querySelector("i");

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    }

});

// Countdown Timer

document.getElementById("calculateBtn").addEventListener("click", function () {

    const date = document.getElementById("anniversaryDate").value;
    const result = document.getElementById("countdownResult");

    if (date === "") {

        result.innerHTML = "Please select an anniversary date.";
        return;

    }

    const today = new Date();
    const anniversary = new Date(date);

    today.setHours(0,0,0,0);
    anniversary.setHours(0,0,0,0);

    const difference = anniversary - today;

    const days = Math.ceil(difference / (1000*60*60*24));

    if(days > 0){

        result.innerHTML =
        '<h3><i class="fa-solid fa-heart" style="color:red;"></i> ' +
        days +
        ' Days Left</h3>';

    }
    else if(days === 0){

        result.innerHTML =
        '<h3><i class="fa-solid fa-gift" style="color:#ff4081;"></i> Happy Anniversary!</h3>';

    }
    else{

        result.innerHTML =
        "<h3>This date has already passed.</h3>";

    }

});

// Greeting Preview

document.getElementById("previewBtn").addEventListener("click", function () {

    let name = document.getElementById("receiverName").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name === ""){

        name = "Loved One";

    }

    if(message === ""){

        message = "Wishing you endless love, happiness and togetherness on your special day.";

    }

    document.getElementById("previewName").innerHTML =
    'Dear ' + name + ' <i class="fa-solid fa-heart" style="color:red;"></i>';

    document.getElementById("previewMessage").innerHTML =
    message;

});

// Template Selection

const cards = document.querySelectorAll(".template-card");
const previewCard = document.getElementById("previewCard");

cards.forEach((card)=>{

    card.addEventListener("click",()=>{

        cards.forEach(c=>{

            c.style.border="none";

        });

        card.style.border="3px solid #ff4081";

        previewCard.classList.remove(
            "template1",
            "template2",
            "template3",
            "template4",
            "template5"
        );

        previewCard.classList.add(card.dataset.template);

    });

});

// QR Code

document.getElementById("generateQR").addEventListener("click", function () {

    const qr = document.getElementById("qrcode");

    qr.innerHTML = "";

    if (typeof QRCode === "undefined") {
        alert("QRCode library is not loaded.");
        return;
    }

    new QRCode(qr, {
        text: window.location.href,
        width: 180,
        height: 180
    });

});
// Copy Link

document.getElementById("copyLink").addEventListener("click",function(){

    navigator.clipboard.writeText(window.location.href);

    alert("Link Copied Successfully!");

});

// Download PNG

document.getElementById("downloadBtn").addEventListener("click",function(){

    html2canvas(document.getElementById("previewCard")).then(function(canvas){

        const link=document.createElement("a");

        link.download="Anniversary_Greeting.png";

        link.href=canvas.toDataURL("image/png");

        link.click();

    });

});

// Download PDF

document.getElementById("downloadPDF").addEventListener("click",function(){

    html2canvas(document.getElementById("previewCard")).then(function(canvas){

        const imgData=canvas.toDataURL("image/png");

        const { jsPDF }=window.jspdf;

        const pdf=new jsPDF();

        pdf.addImage(imgData,"PNG",10,20,190,90);

        pdf.save("Anniversary_Greeting.pdf");

    });

});

// Scroll Button

document.getElementById("startBtn").addEventListener("click",function(){

    document.getElementById("templates").scrollIntoView({

        behavior:"smooth"

    });

});

// WhatsApp Share

const whatsappBtn=document.getElementById("whatsappShare");

if(whatsappBtn){

    whatsappBtn.addEventListener("click",function(){

        const text="Check out my Anniversary Greeting! " + window.location.href;

        window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank");

    });

}

// Background Music

const music=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");

if(music && musicBtn){

    musicBtn.addEventListener("click",function(){

        if(music.paused){

            music.play();
            musicBtn.innerHTML='<i class="fa-solid fa-pause"></i> Pause Music';

        }else{

            music.pause();
            musicBtn.innerHTML='<i class="fa-solid fa-play"></i> Play Music';

        }

    });

}