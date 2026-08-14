/* ================= PAGE NAVIGATION ================= */

function showPage(pageName) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {

        page.classList.remove("active");

    });


    document.getElementById(pageName)
        .classList.add("active");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ================= SUBSCRIBE ================= */

function subscribe() {

    let name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value;


    if (name === "" || email === "") {

        alert("Please enter your name and email.");

        return;
    }


    alert(
        "Thank you " +
        name +
        "! You have successfully subscribed."
    );


    document.getElementById("name").value = "";

    document.getElementById("email").value = "";
}


/* ================= SWAP CITIES ================= */

function swapCities() {

    let from =
        document.getElementById("from");

    let to =
        document.getElementById("to");


    let temp = from.value;

    from.value = to.value;

    to.value = temp;
}


/* ================= SEARCH FLIGHT ================= */

function searchFlight() {

    let from =
        document.getElementById("from").value;

    let to =
        document.getElementById("to").value;

    let date =
        document.getElementById("depart").value;


    if (
        from === "" ||
        to === "" ||
        date === ""
    ) {

        alert(
            "Please enter From, To and Departure Date."
        );

        return;
    }


    document.getElementById(
        "searchResult"
    ).innerHTML =

        "<p style='text-align:center;" +
        "background:white;" +
        "padding:20px;" +
        "border-radius:15px;'>" +

        "✈ Flight Search Complete<br><br>" +

        "<strong>" +
        from.toUpperCase() +
        " → " +
        to.toUpperCase() +
        "</strong><br><br>" +

        "Departure: " +
        date +

        "</p>";
}


/* ================= MANAGE BOOKING ================= */

function manageBooking() {

    let pnr =
        document.getElementById("pnr").value;

    let lastName =
        document.getElementById("lastName").value;


    if (
        pnr === "" ||
        lastName === ""
    ) {

        alert(
            "Please enter PNR and Last Name."
        );

        return;
    }


    document.getElementById(
        "manageResult"
    ).innerHTML =

        "Booking <strong>" +
        pnr.toUpperCase() +
        "</strong> found for " +
        "<strong>" +
        lastName +
        "</strong>.";
}


/* ================= CHECK IN ================= */

function checkIn() {

    let ticket =
        document.getElementById("ticket").value;

    let lastName =
        document.getElementById(
            "checkLastName"
        ).value;


    if (
        ticket === "" ||
        lastName === ""
    ) {

        alert(
            "Please enter ticket number and last name."
        );

        return;
    }


    document.getElementById(
        "checkResult"
    ).innerHTML =

        "Check-in successful for ticket " +
        "<strong>" +
        ticket +
        "</strong>.";
}


/* ================= FLIGHT STATUS ================= */

function flightStatus() {

    let flight =
        document.getElementById(
            "flightNumber"
        ).value;

    let date =
        document.getElementById(
            "statusDate"
        ).value;


    if (
        flight === "" ||
        date === ""
    ) {

        alert(
            "Please enter flight number and date."
        );

        return;
    }


    document.getElementById(
        "statusResult"
    ).innerHTML =

        "Flight <strong>" +
        flight.toUpperCase() +
        "</strong> on " +
        "<strong>" +
        date +
        "</strong> is currently " +
        "<strong>ON TIME ✈</strong>.";
}


/* ================= LOGIN ================= */

function openLogin() {

    document
        .getElementById("loginBox")
        .classList.add("show");
}


function openSignin() {

    document
        .getElementById("loginBox")
        .classList.add("show");
}


function closeLogin() {

    document
        .getElementById("loginBox")
        .classList.remove("show");
}


function loginMessage() {

    document.getElementById(
        "loginMessage"
    ).innerHTML =

        "Login successful! Welcome to Sky High ✈️";
}


/* ================= CLOSE MODAL ================= */

window.onclick = function(event) {

    let modal =
        document.getElementById("loginBox");


    if (event.target === modal) {

        closeLogin();

    }

};