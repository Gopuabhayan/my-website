const contactForm = document.querySelector('.contact form');
const toastBox = document.getElementById('toastBox');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent page reload

    const btn = this.querySelector('.btn');
    const originalText = btn.value;

    // Simulate sending data
    btn.value = 'Sending...';

    setTimeout(() => {
        showToast('<i class="fas fa-check-circle"></i> Message Sent Successfully!');

        // Reset the form and button
        this.reset();
        btn.value = originalText;
    }, 1500);
});

function showToast(msg) {
    let toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerHTML = msg;

    // Add the toast to the container
    toastBox.appendChild(toast);

    // Remove the toast element after execution to keep DOM clean
    setTimeout(() => {
        toast.remove();
    }, 3600);
}
