// Rental Page: Price Calculator
function calcTotal() {
    let d = document.getElementById('days').value;
    let p = document.getElementById('price').value;
    const totalDisplay = document.getElementById('total');

    if (d === '' || p === '' || d <= 0 || p <= 0) {
        totalDisplay.innerHTML = "Please enter valid numbers.";
        totalDisplay.style.color = "red";
        return;
    }

    // Success calculation
    totalDisplay.style.color = "#388e3c"; // Switch back to green if previously red
    totalDisplay.innerHTML = 'Total Price: RM ' + (d * p);
}

// Rental Page: Booking validation
let bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        let n = document.getElementById('name').value;
        let e1 = document.getElementById('email').value;

        if (n === '' || e1 === '') {
            alert('All fields required');
            return;
        }

        alert('Booking Successful!');
        this.reset();
    });
}

// Contact Page: Feedback validation
let feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();

        let n = document.getElementById('fname').value;
        let e1 = document.getElementById('femail').value;
        let m = document.getElementById('message').value;

        if (n === '' || e1 === '' || m === '') {
            alert('All fields required');
            return;
        }

        if (m.length < 10) {
            alert('Feedback must be at least 10 characters');
            return;
        }

        alert("Thank you, " + n + "! Your feedback has been received.");
        this.reset();
    });
}