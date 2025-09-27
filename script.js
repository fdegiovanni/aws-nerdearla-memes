// Templates de memes populares con URLs de imgflip
const memeTemplates = [
    { id: 61579, name: "One Does Not Simply", url: "https://i.imgflip.com/1bij.jpg" },
    { id: 181913649, name: "Drake Pointing", url: "https://i.imgflip.com/30b1gx.jpg" },
    { id: 87743020, name: "Two Buttons", url: "https://i.imgflip.com/1g8my4.jpg" },
    { id: 112126428, name: "Distracted Boyfriend", url: "https://i.imgflip.com/1ur9b0.jpg" },
    { id: 131087935, name: "Running Away Balloon", url: "https://i.imgflip.com/261o3j.jpg" },
    { id: 247375501, name: "Buff Doge vs. Cheems", url: "https://i.imgflip.com/43a45p.jpg" },
    { id: 102156234, name: "Mocking Spongebob", url: "https://i.imgflip.com/1otk96.jpg" },
    { id: 124822590, name: "Left Exit 12 Off Ramp", url: "https://i.imgflip.com/22bdq6.jpg" }
];

// Frases predefinidas para memes automáticos
const topTexts = [
    "CUANDO USAS AMAZON Q DEVELOPER",
    "YO PROGRAMANDO SIN IA",
    "DEBUGGING A LAS 3AM",
    "CUANDO FUNCIONA EN PRODUCCIÓN",
    "NERDEARLA 2024",
    "AWS BUILDERS",
    "CUANDO EL CÓDIGO COMPILA",
    "PAIR PROGRAMMING CON IA"
];

const bottomTexts = [
    "Y EL CÓDIGO FUNCIONA PERFECTO",
    "VS YO CON AMAZON Q",
    "PERO ENCUENTRO EL BUG",
    "SIN ROMPER NADA",
    "MEJOR EVENTO TECH",
    "CONSTRUYENDO EL FUTURO",
    "AL PRIMER INTENTO",
    "NUEVA ERA DE DESARROLLO"
];

// Variables globales
let memesGenerated = 0;
let templatesUsed = new Set();
let currentMeme = null;

// Elementos del DOM
const generateBtn = document.getElementById('generateBtn');
const customBtn = document.getElementById('customBtn');
const customControls = document.getElementById('customControls');
const createCustomBtn = document.getElementById('createCustomBtn');
const topTextInput = document.getElementById('topText');
const bottomTextInput = document.getElementById('bottomText');
const memeContainer = document.getElementById('memeContainer');
const memeActions = document.getElementById('memeActions');
const downloadBtn = document.getElementById('downloadBtn');
const shareBtn = document.getElementById('shareBtn');
const memesGeneratedSpan = document.getElementById('memesGenerated');
const templatesUsedSpan = document.getElementById('templatesUsed');

// Event listeners
generateBtn.addEventListener('click', generateRandomMeme);
customBtn.addEventListener('click', toggleCustomControls);
createCustomBtn.addEventListener('click', createCustomMeme);
downloadBtn.addEventListener('click', downloadMeme);
shareBtn.addEventListener('click', shareMeme);

// Función para generar meme aleatorio
function generateRandomMeme() {
    const template = memeTemplates[Math.floor(Math.random() * memeTemplates.length)];
    const topText = topTexts[Math.floor(Math.random() * topTexts.length)];
    const bottomText = bottomTexts[Math.floor(Math.random() * bottomTexts.length)];
    
    createMeme(template, topText, bottomText);
}

// Función para alternar controles personalizados
function toggleCustomControls() {
    customControls.classList.toggle('hidden');
    customBtn.textContent = customControls.classList.contains('hidden') ? 
        '🎨 Personalizar' : '❌ Cancelar';
}

// Función para crear meme personalizado
function createCustomMeme() {
    const topText = topTextInput.value.trim() || 'TEXTO SUPERIOR';
    const bottomText = bottomTextInput.value.trim() || 'TEXTO INFERIOR';
    const template = memeTemplates[Math.floor(Math.random() * memeTemplates.length)];
    
    createMeme(template, topText, bottomText);
    
    // Limpiar inputs
    topTextInput.value = '';
    bottomTextInput.value = '';
    toggleCustomControls();
}

// Función principal para crear meme
function createMeme(template, topText, bottomText) {
    // Actualizar estadísticas
    memesGenerated++;
    templatesUsed.add(template.id);
    updateStats();
    
    // Crear estructura del meme
    memeContainer.innerHTML = `
        <div class="meme-wrapper" style="position: relative; display: inline-block;">
            <img src="${template.url}" alt="${template.name}" class="meme-image" crossorigin="anonymous">
            <div class="meme-text top">${topText}</div>
            <div class="meme-text bottom">${bottomText}</div>
        </div>
    `;
    
    // Guardar meme actual para descargar
    currentMeme = {
        template: template,
        topText: topText,
        bottomText: bottomText
    };
    
    // Mostrar acciones
    memeActions.classList.remove('hidden');
    
    // Scroll suave al meme
    memeContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Función para actualizar estadísticas
function updateStats() {
    memesGeneratedSpan.textContent = memesGenerated;
    templatesUsedSpan.textContent = templatesUsed.size;
}

// Función para descargar meme
function downloadMeme() {
    if (!currentMeme) return;
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = document.querySelector('.meme-image');
    
    if (!img) return;
    
    // Configurar canvas
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    
    // Dibujar imagen
    ctx.drawImage(img, 0, 0);
    
    // Configurar texto
    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 3;
    ctx.font = `${canvas.width * 0.05}px Impact, Arial Black, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    
    // Dibujar texto superior
    const topY = canvas.height * 0.05;
    ctx.strokeText(currentMeme.topText, canvas.width / 2, topY);
    ctx.fillText(currentMeme.topText, canvas.width / 2, topY);
    
    // Dibujar texto inferior
    ctx.textBaseline = 'bottom';
    const bottomY = canvas.height * 0.95;
    ctx.strokeText(currentMeme.bottomText, canvas.width / 2, bottomY);
    ctx.fillText(currentMeme.bottomText, canvas.width / 2, bottomY);
    
    // Descargar
    const link = document.createElement('a');
    link.download = `nerdear-meme-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
}

// Función para compartir meme
function shareMeme() {
    if (!currentMeme) return;
    
    const shareText = `¡Mira este meme que creé con Amazon Q Developer en Nerdearla! 🚀\n\n"${currentMeme.topText}"\n"${currentMeme.bottomText}"\n\n#Nerdearla2024 #AmazonQDeveloper #AWS`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Mi Meme de Nerdearla',
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback: copiar al clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            alert('¡Texto copiado al portapapeles! Compártelo en tus redes sociales 🎉');
        });
    }
}

// Animación de entrada
document.addEventListener('DOMContentLoaded', () => {
    // Animar elementos al cargar
    const cards = document.querySelectorAll('.generator-card, .stats-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Easter egg: Konami code para meme especial
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        const specialTemplate = memeTemplates[0];
        createMeme(specialTemplate, 'KONAMI CODE ACTIVATED', 'NERDEAR LEVEL: LEGENDARY');
        konamiCode = [];
    }
});