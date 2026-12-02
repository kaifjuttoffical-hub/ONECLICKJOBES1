
/* =====================================
   ONE CLICK SERVICES
   ADMIN JAVASCRIPT
   OWNER: KAIF DEBATER
===================================== */

// IMPORTANT:
// This is a frontend demonstration only.
// Real secure login and permanent database
// will be connected in the next step.

document.addEventListener("DOMContentLoaded", function () {

    const loginPage = document.getElementById("loginPage");
    const dashboard = document.getElementById("dashboard");
    const loginForm = document.getElementById("loginForm");
    const logoutBtn = document.getElementById("logoutBtn");

    // SHOW DASHBOARD SECTION
    function showSection(sectionId) {

        document.querySelectorAll(".admin-section").forEach(section => {
            section.hidden = section.id !== sectionId;
        });

        document.querySelectorAll(".nav-btn").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.section === sectionId
            );
        });

    }

    // NAVIGATION
    document.querySelectorAll(".nav-btn").forEach(button => {

        button.addEventListener("click", function () {

            showSection(this.dataset.section);

        });

    });


    // FRONTEND DEMO LOGIN
    // Not a secure production authentication system.
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {
            alert("Please enter your email and password.");
            return;
        }

        alert(
            "Login interface is ready. Secure owner authentication " +
            "will be activated after Firebase setup."
        );

    });


    // LOGOUT
    logoutBtn.addEventListener("click", function () {

        dashboard.hidden = true;
        loginPage.style.display = "flex";

        loginForm.reset();

        alert("You have returned to the login page.");

    });


    // OPEN DASHBOARD SECTION
    showSection("overview");


    // FORM DEMONSTRATION
    // Data is not saved yet. Database integration comes next.

    const forms = [
        "jobForm",
        "admissionForm",
        "productForm",
        "settingsForm"
    ];

    forms.forEach(formId => {

        const form = document.getElementById(formId);

        if (!form) return;

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            alert(
                "Your form interface is ready. " +
                "Permanent saving will be activated after database setup."
            );

        });

    });

    console.log("ONE CLICK SERVICES Admin Interface Loaded.");

});
