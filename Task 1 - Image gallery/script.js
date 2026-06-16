let currentImageIndex = 0;
let visibleImages = [];

// Initialize image targets for Lightbox
function updateVisibleImages() {
    visibleImages = Array.from(document.querySelectorAll('.gallery-item:not(.hide) img'));
}

// Lightbox Navigation Functions
function openLightbox(index) {
    updateVisibleImages();
    const clickedImg = document.querySelectorAll('.gallery-item img')[index];
    currentImageIndex = visibleImages.indexOf(clickedImg);
    
    if(currentImageIndex === -1) currentImageIndex = 0; // Fallback security

    showLightboxImage();
    document.getElementById('lightbox').style.display = 'flex';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

function showLightboxImage() {
    const imgElement = visibleImages[currentImageIndex];
    document.getElementById('lightbox-img').src = imgElement.src;
    document.getElementById('lightbox-caption').innerText = imgElement.nextElementSibling.innerText;
}

function changeImage(step) {
    currentImageIndex += step;
    if (currentImageIndex >= visibleImages.length) currentImageIndex = 0;
    if (currentImageIndex < 0) currentImageIndex = visibleImages.length - 1;
    showLightboxImage();
}

// Bonus Feature: Filtering System
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.filter-buttons .btn');
    
    // Manage Active State Classes on Buttons
    buttons.forEach(btn => {
        if(btn.innerText.toLowerCase().includes(category)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Toggle Visibility
    items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
            item.classList.remove('hide');
        } else {
            item.classList.add('hide');
        }
    });
}