/* =========================================================
   LATAI FITNESS CLUB
   JAVASCRIPT
========================================================= */


/* =========================================================
   NAVIGATION
========================================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("open");

        const isOpen =
            navLinks.classList.contains("open");

        menuToggle.textContent =
            isOpen ? "✕" : "☰";

    });


    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.textContent = "☰";

        });

    });

}


/* =========================================================
   CURRENT YEAR
========================================================= */

const yearElement =
    document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* =========================================================
   WHATSAPP NUMBER
========================================================= */

const whatsappNumber =
    "918925707777";


/* =========================================================
   MEMBERSHIP FORM
========================================================= */

const membershipForm =
    document.getElementById("membershipForm");


if (membershipForm) {

    membershipForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document.getElementById("memberName").value.trim();

        const phone =
            document.getElementById("memberPhone").value.trim();

        const plan =
            document.getElementById("membershipPlan").value;

        const goal =
            document.getElementById("fitnessGoal").value;

        const startDate =
            document.getElementById("startDate").value;

        const message =
            document.getElementById("memberMessage").value.trim();


        const whatsappMessage =

`Hello LATAI FITNESS CLUB,

I would like to enquire about membership.

Name: ${name}
Phone: ${phone}
Membership Plan: ${plan}
Fitness Goal: ${goal}
Preferred Start Date: ${startDate || "Not specified"}

Message:
${message || "No additional message."}`;


        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


        window.open(
            whatsappURL,
            "_blank"
        );

    });

}


/* =========================================================
   SUPPLEMENT PRODUCT BUTTONS
========================================================= */

const supplementButtons =
    document.querySelectorAll(".supplement-enquire");

const supplementSelect =
    document.getElementById("suppProduct");


supplementButtons.forEach(button => {

    button.addEventListener("click", () => {

        const product =
            button.dataset.product;

        if (supplementSelect) {

            supplementSelect.value =
                product;

        }

        const enquiryBox =
            document.querySelector(".supplement-enquiry");

        if (enquiryBox) {

            enquiryBox.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    });

});


/* =========================================================
   SUPPLEMENT FORM
========================================================= */

const supplementForm =
    document.getElementById("supplementForm");


if (supplementForm) {

    supplementForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document.getElementById("suppName").value.trim();

        const phone =
            document.getElementById("suppPhone").value.trim();

        const product =
            document.getElementById("suppProduct").value;

        const quantity =
            document.getElementById("suppQuantity").value;

        const message =
            document.getElementById("suppMessage").value.trim();


        const whatsappMessage =

`Hello LATAI FITNESS CLUB,

I would like to enquire about a supplement.

Name: ${name}
Phone: ${phone}
Supplement: ${product}
Quantity: ${quantity}

Message:
${message || "No additional requirement."}`;


        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


        window.open(
            whatsappURL,
            "_blank"
        );

    });

}


/* =========================================================
   REVIEW SLIDER
========================================================= */

const reviewTrack =
    document.getElementById("reviewTrack");

const reviewSlider =
    document.querySelector(".review-slider");

const reviewDots =
    document.getElementById("reviewDots");


if (reviewTrack && reviewSlider) {

    const cards =
        Array.from(
            reviewTrack.querySelectorAll(".review-card")
        );


    let currentPosition = 0;

    let isPaused = false;

    let animationFrame;

    let lastTimestamp = null;


    /*
       VERY SLOW SPEED

       Lower number = slower movement.

       This is intentionally slow so the reviews
       feel premium rather than like a fast carousel.
    */

    const speed =
        window.innerWidth <= 600
            ? 0.018
            : 0.025;


    /* =====================================================
       DOTS
    ===================================================== */

    if (reviewDots) {

        cards.forEach((card, index) => {

            const dot =
                document.createElement("span");

            dot.className =
                "review-dot";

            if (index === 0) {

                dot.classList.add("active");

            }

            reviewDots.appendChild(dot);

        });

    }


    const dots =
        reviewDots
            ? Array.from(
                reviewDots.querySelectorAll(".review-dot")
            )
            : [];


    /* =====================================================
       FIND CARD WIDTH
    ===================================================== */

    function getCardStep() {

        if (!cards.length) {
            return 0;
        }


        const cardWidth =
            cards[0].getBoundingClientRect().width;


        const style =
            window.getComputedStyle(reviewTrack);


        const gap =
            parseFloat(style.columnGap || style.gap) || 20;


        return cardWidth + gap;

    }


    /* =====================================================
       UPDATE DOT
    ===================================================== */

    function updateDots() {

        if (!dots.length) {
            return;
        }


        const cardStep =
            getCardStep();


        if (!cardStep) {
            return;
        }


        const index =
            Math.round(
                Math.abs(currentPosition) /
                cardStep
            ) % cards.length;


        dots.forEach((dot, dotIndex) => {

            dot.classList.toggle(
                "active",
                dotIndex === index
            );

        });

    }


    /* =====================================================
       ANIMATION
    ===================================================== */

    function animate(timestamp) {

        if (!lastTimestamp) {

            lastTimestamp =
                timestamp;

        }


        const delta =
            timestamp -
            lastTimestamp;


        lastTimestamp =
            timestamp;


        if (!isPaused) {

            currentPosition -=
                speed * delta;


            const cardStep =
                getCardStep();


            /*
               Once the first card has moved completely
               out, move it to the end.

               This creates a continuous slideshow.
            */

            if (
                cardStep > 0 &&
                Math.abs(currentPosition) >= cardStep
            ) {

                currentPosition += cardStep;

                const firstCard =
                    reviewTrack.firstElementChild;

                if (firstCard) {

                    reviewTrack.appendChild(
                        firstCard
                    );

                }

            }


            reviewTrack.style.transform =
                `translate3d(${currentPosition}px, 0, 0)`;


            updateDots();

        }


        animationFrame =
            requestAnimationFrame(animate);

    }


    animationFrame =
        requestAnimationFrame(animate);


    /* =====================================================
       CLICK TO PAUSE / RESUME
    ===================================================== */

    cards.forEach(card => {

        card.addEventListener("click", () => {

            isPaused =
                !isPaused;


            card.classList.toggle(
                "paused",
                isPaused
            );

        });

    });


    /*
       Also pause when the pointer is over the slider
       on desktop.

       This makes it easier to read a review.
    */

    reviewSlider.addEventListener(
        "mouseenter",
        () => {

            isPaused = true;

        }
    );


    reviewSlider.addEventListener(
        "mouseleave",
        () => {

            /*
               Don't automatically resume if a card
               was intentionally clicked.

               Clicking the card controls the state.
            */

        }
    );


    /* =====================================================
       RESIZE
    ===================================================== */

    window.addEventListener(
        "resize",
        () => {

            reviewTrack.style.transform =
                `translate3d(${currentPosition}px, 0, 0)`;

            updateDots();

        }
    );

}


/* =========================================================
   SIMPLE SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".feature-card, .program-card, .supplement-card, .why-grid article"
    );


if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================================================
   END
========================================================= */