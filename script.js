// Document Search

function searchDocuments() {

    let searchText = document.getElementById("documentSearch").value.toLowerCase();

    let documents = document.querySelectorAll(".document-item");


    documents.forEach(function (documentItem) {

        let documentText = documentItem.innerText.toLowerCase();


        if (documentText.includes(searchText)) {

            documentItem.style.display = "block";

        }

        else {

            documentItem.style.display = "none";

        }

    });

}


// Document Details

function showDocument(documentName) {

    alert(

        documentName +

        "\n\n" +

        "Detailed information about this historical document will be displayed here."

    );

}


// Interview Button

function playInterview(interviewName) {

    alert(

        interviewName +

        "\n\n" +

        "Audio or video player will start here."

    );

}


// Gallery Filter

function filterGallery(category) {

    let galleryItems = document.querySelectorAll(".gallery-item");

    let buttons = document.querySelectorAll(".gallery-btn");


    buttons.forEach(function (button) {

        button.classList.remove("active");

    });


    event.target.classList.add("active");


    galleryItems.forEach(function (item) {

        if (category === "all") {

            item.style.display = "block";

        }

        else if (item.classList.contains(category)) {

            item.style.display = "block";

        }

        else {

            item.style.display = "none";

        }

    });

}


// Open Image Modal

function openImage(imageSource) {

    let modal = document.getElementById("imageModal");

    let modalImage = document.getElementById("modalImage");

    let downloadImage = document.getElementById("downloadImage");


    modal.style.display = "block";

    modalImage.src = imageSource;

    downloadImage.href = imageSource;

}


// Close Image Modal

function closeImage() {

    document.getElementById("imageModal").style.display = "none";

}


// Contact Form Validation

let contactForm = document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();


        let name = document.getElementById("name").value.trim();

        let email = document.getElementById("email").value.trim();

        let subject = document.getElementById("subject").value.trim();

        let message = document.getElementById("message").value.trim();


        if (name === "" || email === "" || subject === "" || message === "") {

            alert("Please fill in all required fields.");

            return;

        }


        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }


        alert("Your contribution has been submitted successfully!");


        contactForm.reset();

    });

}