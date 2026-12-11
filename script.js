// 1. Filter Services Function
function filterServices(category, clickedButton) {
    var cards = document.getElementsByClassName("service-item");
    var buttons = document.getElementsByClassName("filter-btn");

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }
    clickedButton.classList.add("active");

    for (var j = 0; j < cards.length; j++) {
        var cardCategory = cards[j].getAttribute("data-category");
        if (category === "all" || cardCategory === category) {
            cards[j].style.display = "block";
        } else {
            cards[j].style.display = "none";
        }
    }
}

// 2. Repair Cost Estimator Function
function calculateEstimate() {
    var devicePrice = parseInt(document.getElementById("deviceType").value, 10);
    var issuePrice = parseInt(document.getElementById("issueType").value, 10);
    var isUrgent = document.getElementById("urgentService").checked;

    var total = devicePrice + issuePrice;
    if (isUrgent) {
        total = total + 250;
    }

    document.getElementById("estimateOutput").innerText = "Estimated Service Cost: ₱" + total;
}

// 3. FAQ Toggle Function
function toggleFaq(button) {
    var answer = button.nextElementSibling;
    var symbol = button.querySelector("span");

    if (answer.style.display === "block") {
        answer.style.display = "none";
        symbol.innerText = "+";
    } else {
        answer.style.display = "block";
        symbol.innerText = "-";
    }
}

// 4. Booking Form Submit Function
function submitBooking(event) {
    event.preventDefault();

    var name = document.getElementById("custName").value;
    var phone = document.getElementById("custPhone").value;
    var device = document.getElementById("custDevice").value;
    var issue = document.getElementById("custIssue").value;

    var messageBox = document.getElementById("bookingMessage");
    messageBox.style.display = "block";
    messageBox.innerHTML =
        "<h3>Booking Received!</h3>" +
        "<p>Thank you, <strong>" + name + "</strong>. Your repair ticket for your <strong>" + device + "</strong> has been recorded.</p>" +
        "<p><strong>Issue:</strong> " + issue + "</p>" +
        "<p>We will text or call you at <strong>" + phone + "</strong> shortly to confirm your schedule.</p>";

    document.getElementById("repairForm").reset();
}

// Attach Event Listeners (no inline HTML event attributes)
var filterButtons = document.getElementsByClassName("filter-btn");
for (var k = 0; k < filterButtons.length; k++) {
    filterButtons[k].addEventListener("click", function () {
        var selectedFilter = this.getAttribute("data-filter");
        filterServices(selectedFilter, this);
    });
}

document.getElementById("deviceType").addEventListener("change", calculateEstimate);
document.getElementById("issueType").addEventListener("change", calculateEstimate);
document.getElementById("urgentService").addEventListener("change", calculateEstimate);

var faqButtons = document.getElementsByClassName("faq-question");
for (var m = 0; m < faqButtons.length; m++) {
    faqButtons[m].addEventListener("click", function () {
        toggleFaq(this);
    });
}

document.getElementById("repairForm").addEventListener("submit", submitBooking);