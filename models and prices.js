// JavaScript for Models & Prices Page


console.log("Models & Prices page loaded.");


// Example: Expand/Collapse model details
document.querySelectorAll('.model-card').forEach(card => {
card.addEventListener('click', () => {
card.classList.toggle('open');
});
});