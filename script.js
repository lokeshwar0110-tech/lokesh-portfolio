document.addEventListener("DOMContentLoaded", () => {

    const text = [
        "Data Analyst",
        "Machine Learning Enthusiast",
        "Power BI Developer",
        "Data Science Student"
    ];

    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";

    const typingElement = document.getElementById("typing");

    function type() {

        if (!typingElement) return;

        if (count === text.length) {
            count = 0;
        }

        currentText = text[count];
        letter = currentText.slice(0, ++index);

        typingElement.textContent = letter;

        if (letter.length === currentText.length) {

            setTimeout(() => {

                index = 0;
                count++;

                setTimeout(type, 300);

            }, 1500);

        } else {

            setTimeout(type, 100);

        }

    }

    type();

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    });

    document.querySelectorAll(".fade-up").forEach(el => {
        observer.observe(el);
    });

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";

    topButton.style.position = "fixed";
    topButton.style.bottom = "25px";
    topButton.style.right = "25px";
    topButton.style.width = "50px";
    topButton.style.height = "50px";
    topButton.style.borderRadius = "50%";
    topButton.style.border = "none";
    topButton.style.cursor = "pointer";
    topButton.style.fontSize = "22px";
    topButton.style.display = "none";
    topButton.style.zIndex = "1000";
    topButton.style.background = "#3b82f6";
    topButton.style.color = "#fff";

    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (pageYOffset >= sectionTop) {
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("text-blue-400");

            if (
                link.getAttribute("href") === "#" + current
            ) {
                link.classList.add("text-blue-400");
            }

        });

    });

});