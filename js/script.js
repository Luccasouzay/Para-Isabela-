// Modal para ampliar foto
function showPhotoModal(imgSrc) {
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:10000;display:flex;align-items:center;justify-content:center;cursor:pointer;';
    modal.innerHTML = `<img src="${imgSrc}" style="max-width:90%;max-height:90%;border-radius:1rem;box-shadow:0 20px 60px rgba(255,255,255,0.3);">`;
    modal.onclick = () => modal.remove();
    document.body.appendChild(modal);
}

// Função para adicionar foto
function addPhoto(slot) {
    const input = slot.querySelector('input[type=file]');
    const existingImg = slot.querySelector('img');
    
    if (existingImg) {
        // Se já tem foto, amplia
        showPhotoModal(existingImg.src);
    } else {
        // Se não tem, adiciona
        input.click();
    }
}

// Upload de fotos
function handlePhotoUpload(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const photoSlot = input.closest('.photo-slot');
            photoSlot.innerHTML = `<img src="${e.target.result}" alt="Nossa foto">`;
        };
        reader.readAsDataURL(file);
    }
}

// Criar efeito de neve
function createSnowflake() {
    const snow = document.getElementById('snow');
    const flake = document.createElement('div');
    flake.className = 'flake';
    flake.innerHTML = '❄️';
    flake.style.left = Math.random() * 100 + '%';
    flake.style.animationDuration = (Math.random() * 3 + 2) + 's';
    flake.style.animationDelay = Math.random() * 2 + 's';
    snow.appendChild(flake);

    setTimeout(() => {
        flake.remove();
    }, 5000);
}

setInterval(createSnowflake, 300);

// Adicionar corações flutuantes ocasionais
function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💜';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '100%';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.zIndex = '1000';
    heart.style.pointerEvents = 'none';
    heart.style.animation = 'float 3s ease-out forwards';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
}

setInterval(createHeart, 2000);

