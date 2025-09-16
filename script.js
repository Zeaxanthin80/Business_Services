const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.getElementsByClassName('close')[0];
const galleryImages = document.getElementsByClassName('gallery-img');

// Add click event to all gallery images
Array.from(galleryImages).forEach(img => {
    img.addEventListener('click', function() {
        modal.style.display = "block";
        modalImg.src = this.src;
    });
});

// Close modal when clicking the × button
closeBtn.addEventListener('click', function() {
    modal.style.display = "none";
});

// Close modal when clicking outside the image
modal.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
