
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
    nav.classList.toggle("show");
});

// Marketplace filtering
const filterButtons = document.querySelectorAll("[data-filter]");
const accountCards = document.querySelectorAll(".account-card");

let currentFilter = "All";

function filterAccounts() {
    const searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    let visibleCount = 0;

    accountCards.forEach(card => {
        const platform = card.dataset.platform;

        const matchesPlatform =
            currentFilter === "All" ||
            platform === currentFilter;

        const matchesSearch =
            card.textContent.toLowerCase().includes(searchValue);

        if (matchesPlatform && matchesSearch) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("totalAccounts").textContent =
        visibleCount;
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterAccounts();
    });
});

// Search functionality
document.getElementById("search")
    .addEventListener("input", filterAccounts);

// Account details preview
document.querySelectorAll(".details-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            alert(
                button.dataset.name +
                "\n\nThis is a sample listing. " +
                "Real account details and eligibility checks " +
                "will be added with the backend."
            );

        });

    });

// Growth service request
document.getElementById("growthForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        alert(
            "Your demo growth request is ready. " +
            "Backend processing will be added later."
        );

        event.target.reset();

    });

// Seller submission
document.getElementById("sellerForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        alert(
            "Demo submission received on this page. " +
            "No information has been sent to a server."
        );

        event.target.reset();

    });
