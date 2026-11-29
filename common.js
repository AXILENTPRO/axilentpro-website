/* AXILENT PRO - WHATSAPP ENQUIRY SYSTEM */

const AXILENT_WHATSAPP = "917834867515";

/* SEND MESSAGE TO WHATSAPP */

function sendWhatsAppMessage(message) {
    const url = "https://wa.me/" + AXILENT_WHATSAPP + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
}

/* PRODUCT ENQUIRY */

function enquireProduct(productName) {
    const message =
        "Hello AXILENT PRO,\n\n" +
        "I am interested in: " + productName + "\n\n" +
        "Please share price and details.";

    sendWhatsAppMessage(message);
}

/* BULK ENQUIRY */

function enquireBulk() {
    const message =
        "Hello AXILENT PRO,\n\n" +
        "I want to enquire about Bulk / Wholesale Audio Cables.\n\n" +
        "Please share your wholesale price list.";

    sendWhatsAppMessage(message);
}

/* CUSTOM CABLE ENQUIRY */

function enquireCustom() {
    const message =
        "Hello AXILENT PRO,\n\n" +
        "I need a customized audio cable.\n\n" +
        "Please contact me regarding custom cable manufacturing.";

    sendWhatsAppMessage(message);
}

/* GENERAL CONTACT */

function enquireContact() {
    const message =
        "Hello AXILENT PRO,\n\n" +
        "I want to contact you regarding Audio Video Cables.";

    sendWhatsAppMessage(message);
}

/* FORM SUPPORT */

document.addEventListener("DOMContentLoaded", function () {

    const forms = document.querySelectorAll("[data-whatsapp-form]");

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const formData = new FormData(form);
            let message = "Hello AXILENT PRO,\n\nEnquiry Details:\n\n";

            formData.forEach(function (value, key) {
                message += key + ": " + value + "\n";
            });

            message += "\nPlease contact me.";

            sendWhatsAppMessage(message);

        });

    });

});

/* BUTTON SUPPORT */

document.addEventListener("click", function (event) {

    const button = event.target.closest("[data-product-enquiry]");

    if (button) {
        const productName = button.getAttribute("data-product-enquiry");
        enquireProduct(productName);
    }

});
