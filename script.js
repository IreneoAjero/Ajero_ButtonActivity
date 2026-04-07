const showMoreBtn = document.getElementById('showMoreBtn');
const contentDiv = document.getElementById('contentDiv');
const backBtn = document.getElementById('backBtn');
const changeContentBtn = document.getElementById('changeContentBtn');
const mainImage = document.getElementById('mainImage');
const description = document.getElementById('description');

// Using showmore brn to show the button
showMoreBtn.addEventListener('click', () => {
    contentDiv.classList.remove('hidden');
    showMoreBtn.style.display = 'none';
});

// Using backbtn to hide the button
backBtn.addEventListener('click', () => {
    contentDiv.classList.add('hidden');
    showMoreBtn.style.display = 'inline-block';
});

// My photos and descriptions using changecontentbtn
changeContentBtn.addEventListener('click', () => {
    if (mainImage.src.includes("photo1.png")) {
        mainImage.src = "photo2.png";
        description.textContent = "Roses are one of the most oldest flowers ever to exist";
    } else {
        mainImage.src = "photo1.png";
        description.textContent = "Exploring the aesthetic of neutral tones and textures.";
    }
});