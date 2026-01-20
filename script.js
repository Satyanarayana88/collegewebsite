document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Thank you for contacting us!');
            contactForm.reset();
        });
    }

    const feedbackForm = document.querySelector('form'); // Selects feedback form in feedback.html
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Feedback submitted successfully!');
            feedbackForm.reset();
        });
    }

    const attendanceForm = document.querySelector('#attendance-form');
    if (attendanceForm) {
        attendanceForm.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Attendance recorded successfully!');
            attendanceForm.reset();
        });
    }

    const marksForm = document.querySelector('#marks-form');
    if (marksForm) {
        marksForm.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Marks submitted successfully!');
            marksForm.reset();
        });
    }
});
