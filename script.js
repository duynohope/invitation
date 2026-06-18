const envelope = document.getElementById("envelope");
const card = document.getElementById("card-container");

let opened = false;

envelope.addEventListener("click", () => {

    if(opened) return;

    opened = true;

    envelope.classList.add("open");

    setTimeout(() => {

        confetti({
            particleCount:180,
            spread:120,
            origin:{y:0.6}
        });

    },1200);

    setTimeout(() => {

        envelope.style.opacity="0";

        card.classList.add("show");

    },2500);

});