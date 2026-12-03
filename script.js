
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const internshipCards = document.querySelectorAll(".internship-card");
const emptyMessage = document.getElementById("emptyMessage");

// Application form elements
const applicationModal = document.getElementById("applicationModal");
const selectedInternship = document.getElementById("selectedInternship");
const applicationForm = document.getElementById("applicationForm");
const closeModal = document.getElementById("closeModal");
const successMessage = document.getElementById("successMessage");

// Search and filter internships
function filterInternships() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value.toLowerCase();

    let visibleCount = 0;

    internshipCards.forEach(function(card) {
        const internshipDetails = card.textContent.toLowerCase();
        const cardDomain = card.dataset.domain.toLowerCase();

        const matchesSearch = internshipDetails.includes(searchText);

        const matchesDomain =
            selectedDomain === "all" ||
            cardDomain === selectedDomain;

        if (matchesSearch && matchesDomain) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    emptyMessage.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);

// Open application form
document.querySelectorAll(".apply-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".internship-card");
        const internshipName = card.querySelector("h3").textContent;

        selectedInternship.textContent =
            "Applying for: " + internshipName;

        applicationForm.reset();
        successMessage.hidden = true;
        applicationModal.hidden = false;
    });
});

// Close application form
closeModal.addEventListener("click", function() {
    applicationModal.hidden = true;
});

// Submit application
applicationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    successMessage.hidden = false;
    applicationForm.reset();
});

// Close when clicking outside the form
applicationModal.addEventListener("click", function(event) {
    if (event.target === applicationModal) {
        applicationModal.hidden = true;
    }
});
