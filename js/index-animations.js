document.addEventListener('DOMContentLoaded', function() {
    gsap.to("h1", 2, {
        top: 0,
        ease: "power4.inOut",
        stagger: {
            amount: 0.125,
        },
    });

    gsap.to(".h1-revealer", 0.1, {
        delay: 2,
        display: "none",
    });

    gsap.from(".home-img", 1, {
        delay: 2,
        scale: 0,
        ease: "power4.inOut",
    });
});
