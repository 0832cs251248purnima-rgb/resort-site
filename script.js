// 1. Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 2. Set Minimum Check-in Date to Today
const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');
const today = new Date().toISOString().split('T')[0];

checkinInput.setAttribute('min', today);
checkoutInput.setAttribute('min', today);

// Update Check-out min date when Check-in changes
checkinInput.addEventListener('change', () => {
    checkoutInput.setAttribute('min', checkinInput.value);
});

// 3. Booking Form Handling & Price Calculation
const bookingForm = document.getElementById('booking-form');
const bookingMessage = document.getElementById('booking-message');

const roomDetails = {
    deluxe: { name: 'Deluxe Room', price: 4500 },
    villa: { name: 'Private Pool Villa', price: 8500 },
    suite: { name: 'Family Suite', price: 11000 }
};

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const checkin = new Date(checkinInput.value);
    const checkout = new Date(checkoutInput.value);
    const roomType = document.getElementById('room-type').value;

    // Validate dates
    if (checkout <= checkin) {
        bookingMessage.style.color = '#c0392b';
        bookingMessage.textContent = 'Check-out date must be after the check-in date.';
        return;
    }

    // Calculate total nights and price
    const nights = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
    const selectedRoom = roomDetails[roomType];
    const totalPrice = (nights * selectedRoom.price).toLocaleString('en-IN');

    // Display confirmation message
    bookingMessage.style.color = '#1b4332';
    bookingMessage.textContent = `Thank you, ${name}! Your ${selectedRoom.name} is booked for ${nights} night(s). Estimated Total: ₹${totalPrice}. Confirmation sent to your email.`;

    // Reset form
    bookingForm.reset();
});