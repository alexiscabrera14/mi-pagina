// Master Trading - Main JavaScript

// Open payment modal
function openPayment() {
    document.getElementById('paymentModal').classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// Close payment modal
function closePayment() {
    document.getElementById('paymentModal').classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Copy alias to clipboard
function copyAlias() {
    const alias = 'alecabrera14';
    navigator.clipboard.writeText(alias).then(() => {
        showNotification('✅ Alias copied to clipboard!');
    }).catch(err => {
        console.error('Copy failed:', err);
        showNotification('❌ Failed to copy. Please copy manually.');
    });
}

// Show notification message
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Handle payment form submission
function handlePayment(event) {
    event.preventDefault();
    
    // Get form values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const transactionId = document.getElementById('transactionId').value.trim();

    // Basic validation
    if (!fullName || !email || !transactionId) {
        showNotification('❌ Please fill all required fields');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('❌ Please enter a valid email address');
        return;
    }

    // Show processing message
    showNotification('⏳ Verifying payment...');
    
    // Store payment info in session storage
    sessionStorage.setItem('paymentVerified', 'true');
    sessionStorage.setItem('customerEmail', email);
    sessionStorage.setItem('customerName', fullName);
    sessionStorage.setItem('transactionId', transactionId);

    // Simulate payment verification (2 seconds delay)
    setTimeout(() => {
        // Hide payment form
        document.getElementById('paymentForm').style.display = 'none';
        
        // Show success message
        document.getElementById('successMessage').classList.add('active');
        
        showNotification('✅ Payment verified successfully!');

        // Log payment details (in production, send to backend)
        console.log('Payment Details:', {
            name: fullName,
            email: email,
            transactionId: transactionId,
            timestamp: new Date().toISOString()
        });
    }, 2000);
}

// Download/redirect to book
function downloadBook() {
    showNotification('📖 Opening your book...');
    
    const customerName = sessionStorage.getItem('customerName');
    const customerEmail = sessionStorage.getItem('customerEmail');
    const transactionId = sessionStorage.getItem('transactionId');

    // Log access
    console.log('Book accessed by:', {
        name: customerName,
        email: customerEmail,
        transaction: transactionId,
        accessTime: new Date().toISOString()
    });
    
    // Redirect to Google Drive after short delay
    setTimeout(() => {
        window.open('https://drive.google.com/file/d/1zeFMYo_1BgqU-f78GLrjNTzVj3IvoTgC/view', '_blank');
        showNotification('✅ Book opened in new tab!');
    }, 1000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('paymentModal');
    if (event.target === modal) {
        closePayment();
    }
}

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closePayment();
    }
});

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Check if user has already paid (page refresh)
    if (sessionStorage.getItem('paymentVerified') === 'true') {
        console.log('Returning customer detected');
    }
});

// Form validation enhancement
const formInputs = document.querySelectorAll('.form-group input');
formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim() === '' && this.hasAttribute('required')) {
            this.style.borderColor = '#ff4444';
        } else {
            this.style.borderColor = '#e0e0e0';
        }
    });

    input.addEventListener('focus', function() {
        this.style.borderColor = '#667eea';
    });
});

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}