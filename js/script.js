const closeButton = document.querySelector('.close-x');
const stickyFooter = document.querySelector('.sticky-footer');

window.toggleRow = function(element, event) {
    if (event.target.classList.contains('apply-btn')) return;
    let container = element.parentElement;
    container.classList.toggle('is-open');
};

closeButton.addEventListener('click', () => {
    stickyFooter.classList.add('is-hidden');
});
