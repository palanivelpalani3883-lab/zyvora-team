/* ================= MOBILE MENU ================= */

function toggleMenu() {

    const nav = document.getElementById("navMenu");

    nav.classList.toggle("active");

}


/* ================= PROJECT MODAL ================= */

function showProject() {

    const modal = document.getElementById("projectModal");

    modal.style.display = "flex";

}


function closeProject() {

    const modal = document.getElementById("projectModal");

    modal.style.display = "none";

}


/* Close modal when clicking outside */

window.addEventListener("click", function(event) {

    const modal = document.getElementById("projectModal");

    if (event.target === modal) {

        modal.style.display = "none";

    }

});


/* ================= CONTACT FORM ================= */

function sendMessage(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Thank you " +
        name +
        "! Your message has been received by Zyvora 2.0."
    );

    event.target.reset();

}


/* ================= NAVIGATION ================= */

document.querySelectorAll("nav a").forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("navMenu").classList.remove("active");

    });

});


/* ================= SCROLL REVEAL ================= */

const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


document.querySelectorAll(
    ".about-card, .team-card, .project-card, .skill-card, .coming-soon"
).forEach(function(element) {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "0.7s ease";

    observer.observe(element);

});