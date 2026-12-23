// The privacy policy page loads this file too, so only set up what's on the page.
(function () {
    var openButton = document.getElementById("contactOpen");
    var closeButton = document.getElementById("contactClose");
    var page = document.getElementById("defaultPage");
    var contact = document.getElementById("contactPage");
    var email = document.getElementById("emailvalue");
    var hint = document.getElementById("emailHint");

    if (!openButton || !contact) return;

    //broken up to prevent webscraping of the email
    var address = "brandon.hilde" + "@" + "icloud.com";

    function showContact(show) {
        page.hidden = show;
        contact.hidden = !show;
        openButton.hidden = show;
        email.textContent = show ? address : "";
        hint.textContent = "Click to copy";
        window.scrollTo(0, 0);
        (show ? closeButton : openButton).focus({ preventScroll: true });
    }

    openButton.addEventListener("click", function () { showContact(true); });
    closeButton.addEventListener("click", function () { showContact(false); });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !contact.hidden) showContact(false);
    });

    email.addEventListener("click", function () {
        var copied = navigator.clipboard
            ? navigator.clipboard.writeText(address)
            : Promise.reject();

        copied.then(
            function () { hint.textContent = "Copied!"; },
            function () { hint.textContent = "Couldn't copy it. Select the address instead."; }
        );
    });
})();
