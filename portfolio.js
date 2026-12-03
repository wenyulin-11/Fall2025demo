const sections = document.querySelectorAll('#siteContent section');
const navLinks = document.querySelectorAll('.navLinks');
const homeScreen = document.getElementById('homeScreen');
const siteContent = document.getElementById('siteContent');

function showSection(target) {
    if (target === 'homeScreen') {
        siteContent.hidden = true;
        homeScreen.hidden = false;
        return;
    }

    homeScreen.hidden = true;
    siteContent.hidden = false;
    sections.forEach(section => {
        section.style.display = section.id === target ? 'block' : 'none';
    });
}

document.getElementById('enterPortfolio').addEventListener('click', () => {
    showSection('portfolioSection');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => showSection(link.dataset.target));
});

// Lightbox elements
const portfolioButtons = document.querySelectorAll('.portfolioLinks');
const lightbox = document.getElementById('lightbox');
const mainImage = document.getElementById('mainImage');
const descriptionText = document.getElementById('imageDescription');
const closeBtn = document.querySelector('.close');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');
const laundryImages = ['laundry1.JPG', 'laundry2.JPG', 'laundry3.JPG']
    .map(image => new URL(image, document.baseURI).href);
let currentGallery = [];
let currentGalleryIndex = 0;

function showGalleryImage(index) {
    currentGalleryIndex = (index + currentGallery.length) % currentGallery.length;
    mainImage.src = currentGallery[currentGalleryIndex];
}

// close
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Lightbox close blank
lightbox.addEventListener('click', e => {
    if(e.target === lightbox) lightbox.style.display = 'none';
});

//  data-description br

portfolioButtons.forEach(button => {
    button.addEventListener('click', () => {
        const img = button.querySelector('img');
        const description = button.dataset.description;

        currentGallery = button.dataset.gallery === 'laundry' ? laundryImages : [];
        currentGalleryIndex = 0;
        mainImage.src = button.dataset.lightboxSrc || (currentGallery.length ? currentGallery[0] : img.src);
        galleryPrev.classList.toggle('is-visible', currentGallery.length > 1);
        galleryNext.classList.toggle('is-visible', currentGallery.length > 1);
        descriptionText.innerHTML = description; 
        lightbox.style.display = 'flex';
    });
});

galleryPrev.addEventListener('click', () => {
    if (currentGallery.length > 1) showGalleryImage(currentGalleryIndex - 1);
});

galleryNext.addEventListener('click', () => {
    if (currentGallery.length > 1) showGalleryImage(currentGalleryIndex + 1);
});
