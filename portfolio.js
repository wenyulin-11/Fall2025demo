const sections = document.querySelectorAll('#siteContent section');
const navLinks = document.querySelectorAll('.navLinks');
const homeScreen = document.getElementById('homeScreen');
const siteContent = document.getElementById('siteContent');
const portfolioList = document.getElementById('portfolioList');

Array.from(portfolioList.children)
    .sort((first, second) => Number(second.dataset.year) - Number(first.dataset.year))
    .forEach(item => portfolioList.appendChild(item));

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
const lightboxPlayLink = document.getElementById('lightboxPlayLink');
const galleries = {
    laundry: ['laundry1.JPG', 'laundry2.JPG', 'laundry3.JPG'],
    fragile: ['fragile1.JPG', 'fragile2.JPG'],
    sandDune: ['sanddune.jpg', 'sanddune2.jpg'],
    nightmare: ['nightmare.jpg', 'nightmare2.jpg']
};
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

        currentGallery = (galleries[button.dataset.gallery] || [])
            .map(image => new URL(image, document.baseURI).href);
        currentGalleryIndex = 0;
        mainImage.src = button.dataset.lightboxSrc || (currentGallery.length ? currentGallery[0] : img.src);
        galleryPrev.classList.toggle('is-visible', currentGallery.length > 1);
        galleryNext.classList.toggle('is-visible', currentGallery.length > 1);
        lightboxPlayLink.hidden = !button.dataset.youtubeUrl;
        lightbox.classList.toggle('has-video', Boolean(button.dataset.youtubeUrl));
        if (button.dataset.youtubeUrl) {
            lightboxPlayLink.href = button.dataset.youtubeUrl;
        } else {
            lightboxPlayLink.removeAttribute('href');
        }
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
