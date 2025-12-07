// Contact Us Loader Script
document.addEventListener("DOMContentLoaded", function () {
    const contactLink = document.querySelector(".contact-link");

    if (contactLink) {
        contactLink.addEventListener("click", function (e) {
            e.preventDefault(); // Stop instant navigation

            // Show loader
            document.querySelector(".loader-overlay").style.display = "flex";

            // Delay before redirecting
            setTimeout(() => {
                window.location.href = contactLink.href;
            }, 1500); // Adjust time if needed (1500ms = 1.5s)
        });
    }
});
