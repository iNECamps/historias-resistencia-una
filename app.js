// Datos del juego
const gameData = {
    personajes: [
        {"id": "P01", "nombre": "Alex", "carrera": "Artes Visuales", "personalidad": "Rebelde y activista", "hobby": "Graffiti", "origen": "Villa Soldati"},
        {"id": "P02", "nombre": "Sofía", "carrera": "Artes Dramáticas", "personalidad": "Carismática y líder", "hobby": "Teatro callejero", "origen": "Congreso"},
        {"id": "P03", "nombre": "Mateo", "carrera": "Artes Multimediales", "personalidad": "Tímido pero genial", "hobby": "Animación digital", "origen": "Floresta"},
        {"id": "P04", "nombre": "Luna", "carrera": "Artes del Movimiento", "personalidad": "Energética y optimista", "hobby": "Danza urbana", "origen": "San Telmo"},
        {"id": "P05", "nombre": "Diego", "carrera": "Música", "personalidad": "Melancólico y profundo", "hobby": "Composición", "origen": "La Boca"},
        {"id": "P06", "nombre": "Valentina", "carrera": "Artes Visuales", "personalidad": "Perfeccionista y detallista", "hobby": "Fotografía analógica", "origen": "Palermo"},
        {"id": "P07", "nombre": "Tomás", "carrera": "Crítica de Artes", "personalidad": "Intelectual y analítico", "hobby": "Escritura", "origen": "Barracas"},
        {"id": "P08", "nombre": "Camila", "carrera": "Artes Visuales", "personalidad": "Espontánea y creativa", "hobby": "Instalaciones", "origen": "Mataderos"},
        {"id": "P09", "nombre": "Joaquín", "carrera": "Artes Dramáticas", "personalidad": "Divertido y extrovertido", "hobby": "Improvisación", "origen": "Pompeya"},
        {"id": "P10", "nombre": "Abril", "carrera": "Folklore", "personalidad": "Tradicional pero progresista", "hobby": "Danzas tradicionales", "origen": "Provincia"}
    ],
    artistas_referentes: [
        {"id": "A01", "nombre": "Milo Lockett", "epoca": "Contemporáneo", "estilo": "Pop Art argentino", "mensaje": "Arte accesible y popular"},
        {"id": "A02", "nombre": "León Ferrari", "epoca": "Contemporáneo", "estilo": "Arte conceptual", "mensaje": "Denuncia social y política"},
        {"id": "A03", "nombre": "Benito Quinquela Martín", "epoca": "S. XX", "estilo": "Realismo social", "mensaje": "Retratar la clase trabajadora"},
        {"id": "A04", "nombre": "Xul Solar", "epoca": "Vanguardia", "estilo": "Surrealismo místico", "mensaje": "Imaginación sin límites"},
        {"id": "A05", "nombre": "Antonio Berni", "epoca": "S. XX", "estilo": "Realismo social", "mensaje": "Compromiso con los marginados"},
        {"id": "A06", "nombre": "Marta Minujín", "epoca": "Contemporáneo", "estilo": "Arte conceptual", "mensaje": "Experiencias participativas"},
        {"id": "A07", "nombre": "Leandro Erlich", "epoca": "Contemporáneo", "estilo": "Instalaciones", "mensaje": "Ilusiones que cuestionan la realidad"},
        {"id": "A08", "nombre": "Nicola Costantino", "epoca": "Contemporáneo", "estilo": "Arte conceptual", "mensaje": "Cuestionar roles sociales"},
        {"id": "A09", "nombre": "Guillermo Kuitca", "epoca": "Contemporáneo", "estilo": "Pintura contemporánea", "mensaje": "Espacios íntimos universales"},
        {"id": "A10", "nombre": "Liliana Porter", "epoca": "Contemporáneo", "estilo": "Arte conceptual", "mensaje": "Reflexión sobre el tiempo y la memoria"}
    ],
    espacios_huergo: [
        {"id": "E01", "lugar": "Aula de Dibujo", "descripcion": "Caballetes y modelo vivo", "ambiente": "Concentración silenciosa"},
        {"id": "E02", "lugar": "Taller de Grabado", "descripcion": "Prensas y olor a tinta", "ambiente": "Artesanal y tradicional"},
        {"id": "E03", "lugar": "Laboratorio Digital", "descripcion": "Computadoras y pantallas", "ambiente": "Tecnológico y moderno"},
        {"id": "E04", "lugar": "Patio Central", "descripcion": "Lugar de encuentro", "ambiente": "Social y relajado"},
        {"id": "E05", "lugar": "Biblioteca", "descripcion": "Libros de arte y silencio", "ambiente": "Estudio e investigación"},
        {"id": "E06", "lugar": "Escaleras", "descripcion": "Tránsito constante", "ambiente": "Encuentros casuales"},
        {"id": "E07", "lugar": "Aula Magna", "descripcion": "Conferencias y eventos", "ambiente": "Formal y ceremonioso"},
        {"id": "E08", "lugar": "Taller de Escultura", "descripcion": "Arcilla y herramientas", "ambiente": "Experimental y táctil"},
        {"id": "E09", "lugar": "Cafetería", "descripcion": "Mesas y conversaciones", "ambiente": "Informal y relajado"},
        {"id": "E10", "lugar": "Terraza", "descripcion": "Vista de la ciudad", "ambiente": "Inspirador y abierto"}
    ],
    conflictos: [
        {"id": "C01", "situacion": "Recorte de Becas", "descripcion": "Las becas estudiantiles fueron suspendidas", "impacto": "Estudiantes en riesgo de abandono"},
        {"id": "C02", "situacion": "Cierre de Talleres", "descripcion": "Falta de presupuesto para materiales", "impacto": "Materias prácticas canceladas"},
        {"id": "C03", "situacion": "Reducción de Personal", "descripcion": "Profesores no pueden renovar contratos", "impacto": "Sobrecarga de trabajo docente"},
        {"id": "C04", "situacion": "Corte de Servicios", "descripcion": "Problemas con luz, gas y agua", "impacto": "Clases suspendidas"},
        {"id": "C05", "situacion": "Falta de Insumos", "descripcion": "No hay papel, tintas ni materiales", "impacto": "Estudiantes compran sus propios materiales"},
        {"id": "C06", "situacion": "Edificio en Mal Estado", "descripcion": "Filtraciones y problemas estructurales", "impacto": "Espacios inhabitables"},
        {"id": "C07", "situacion": "Cancelación de Eventos", "descripcion": "Sin presupuesto para muestras", "impacto": "Pérdida de espacios de exhibición"},
        {"id": "C08", "situacion": "Aumento de Aranceles", "descripcion": "Propuesta de universidad arancelada", "impacto": "Exclusión por motivos económicos"},
        {"id": "C09", "situacion": "Reducción de Horarios", "descripcion": "Menos turnos para ahorrar costos", "impacto": "Estudiantes sin cupos"},
        {"id": "C10", "situacion": "Pérdida de Equipos", "descripcion": "Computadoras y equipos sin mantenimiento", "impacto": "Materias técnicas afectadas"}
    ],
    acciones_resistencia: [
        {"id": "R01", "accion": "Toma del Edificio", "descripcion": "Ocupar pacíficamente las instalaciones", "resultado": "Visibilizar el conflicto"},
        {"id": "R02", "accion": "Mural Colectivo", "descripcion": "Pintar un mural de protesta", "resultado": "Arte como herramienta política"},
        {"id": "R03", "accion": "Performance en la Calle", "descripcion": "Actuación en el espacio público", "resultado": "Llamar la atención mediática"},
        {"id": "R04", "accion": "Festival de Arte Libre", "descripcion": "Evento gratuito y autogestivo", "resultado": "Demostrar valor cultural"},
        {"id": "R05", "accion": "Cadena Humana", "descripcion": "Rodear el edificio tomados de la mano", "resultado": "Símbolo de unidad"},
        {"id": "R06", "accion": "Intervención Digital", "descripcion": "Campaña en redes sociales", "resultado": "Viralizar la causa"},
        {"id": "R07", "accion": "Clase Pública", "descripcion": "Dictar clases en la vereda", "resultado": "Mostrar lo que se pierde"},
        {"id": "R08", "accion": "Arte por Trueque", "descripcion": "Intercambiar obras por materiales", "resultado": "Economía solidaria"},
        {"id": "R09", "accion": "Carta Abierta", "descripcion": "Texto firmado por la comunidad", "resultado": "Posicionar el debate público"},
        {"id": "R10", "accion": "Vigilia Creativa", "descripcion": "Pasar la noche creando en protesta", "resultado": "Resistencia constante"}
    ],
    objetivos_dia_perfecto: [
        {"id": "O01", "objetivo": "Inaugurar una muestra personal", "motivacion": "Reconocimiento artístico"},
        {"id": "O02", "objetivo": "Conseguir que su artista favorito visite la UNA", "motivacion": "Inspiración directa"},
        {"id": "O03", "objetivo": "Ganar el concurso de arte estudiantil", "motivacion": "Validación y premio"},
        {"id": "O04", "objetivo": "Convencer a un político de apoyar la universidad", "motivacion": "Cambio político"},
        {"id": "O05", "objetivo": "Reunir fondos para salvar un taller", "motivacion": "Preservar la educación"},
        {"id": "O06", "objetivo": "Crear una obra colaborativa", "motivacion": "Unión de la comunidad"},
        {"id": "O07", "objetivo": "Conseguir que un medio importante cubra la protesta", "motivacion": "Visibilidad mediática"},
        {"id": "O08", "objetivo": "Intercambiar arte con estudiantes de otro país", "motivacion": "Conexión internacional"},
        {"id": "O09", "objetivo": "Lograr que vuelvan las becas", "motivacion": "Justicia social"},
        {"id": "O10", "objetivo": "Demostrar que el arte transforma vidas", "motivacion": "Valor del arte público"}
    ]
};

// Estado del juego
let gameState = {
    currentScreen: 'welcome',
    selectedMode: null,
    playerCards: [],
    timerEnabled: false,
    timerDuration: 10,
    timerInterval: null,
    timeRemaining: 0,
    savedStories: []
};

// Configuraciones de modalidades
const modeConfigs = {
    individual: {
        personajes: 1,
        artistas_referentes: 1,
        espacios_huergo: 1,
        conflictos: 1,
        acciones_resistencia: 2,
        objetivos_dia_perfecto: 1
    },
    collaborative: {
        personajes: 3,
        artistas_referentes: 2,
        espacios_huergo: 2,
        conflictos: 1,
        acciones_resistencia: 3,
        objetivos_dia_perfecto: 1
    },
    branched: {
        personajes: 1,
        artistas_referentes: 1,
        espacios_huergo: 3,
        conflictos: 2,
        acciones_resistencia: 4,
        objetivos_dia_perfecto: 2
    }
};

// Nombres de modalidades en español
const modeNames = {
    individual: 'Individual',
    collaborative: 'Colaborativa',
    branched: 'Ramificada'
};

// Utilidades
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getRandomCards(category, count) {
    const shuffled = shuffleArray(gameData[category]);
    return shuffled.slice(0, count);
}

// Navegación entre pantallas
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    gameState.currentScreen = screenId;
}

// Funciones de navegación
function showWelcome() {
    showScreen('welcome-screen');
}

function showModeSelection() {
    showScreen('mode-screen');
}

function showConfig() {
    showScreen('config-screen');
}

function showGame() {
    showScreen('game-screen');
}

function showGallery() {
    const galleryContainer = document.getElementById('stories-gallery');
    
    // Limpiar galería excepto la historia de ejemplo
    const sampleStory = galleryContainer.querySelector('.sample-story');
    galleryContainer.innerHTML = '';
    if (sampleStory) {
        galleryContainer.appendChild(sampleStory);
    }
    
    // Agregar historias guardadas
    gameState.savedStories.forEach(story => {
        const storyCard = createStoryCard(story);
        galleryContainer.appendChild(storyCard);
    });
    
    showScreen('gallery-screen');
}

// Selección de modalidad
function selectMode(mode) {
    gameState.selectedMode = mode;
    document.getElementById('selected-mode').textContent = modeNames[mode];
    showConfig();
}

// Iniciar juego
function startGame() {
    if (!gameState.selectedMode) {
        alert('Por favor selecciona una modalidad de juego');
        return;
    }
    
    dealCards();
    setupTimer();
    renderPlayerCards();
    showGame();
}

// Reparto de cartas
function dealCards() {
    const config = modeConfigs[gameState.selectedMode];
    gameState.playerCards = [];
    
    Object.keys(config).forEach(category => {
        const cards = getRandomCards(category, config[category]);
        cards.forEach(card => {
            gameState.playerCards.push({
                ...card,
                category: category
            });
        });
    });
}

// Timer
function setupTimer() {
    if (!gameState.timerEnabled) {
        document.getElementById('timer-display').classList.add('hidden');
        return;
    }
    
    document.getElementById('timer-display').classList.remove('hidden');
    gameState.timeRemaining = gameState.timerDuration * 60; // convertir a segundos
    updateTimerDisplay();
    
    gameState.timerInterval = setInterval(() => {
        gameState.timeRemaining--;
        updateTimerDisplay();
        
        if (gameState.timeRemaining <= 0) {
            clearInterval(gameState.timerInterval);
            alert('¡Tiempo agotado! Puedes continuar escribiendo sin límite de tiempo.');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timeRemaining / 60);
    const seconds = gameState.timeRemaining % 60;
    const display = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    const timerElement = document.getElementById('timer-display');
    const timerText = document.getElementById('timer-text');
    timerText.textContent = display;
    
    // Cambiar color según tiempo restante
    timerElement.classList.remove('warning', 'danger');
    if (gameState.timeRemaining <= 60) {
        timerElement.classList.add('danger');
    } else if (gameState.timeRemaining <= 180) {
        timerElement.classList.add('warning');
    }
}

// Renderizado de cartas
function renderPlayerCards() {
    const container = document.getElementById('player-cards');
    container.innerHTML = '';
    
    gameState.playerCards.forEach(card => {
        const cardElement = createCardElement(card);
        container.appendChild(cardElement);
    });
}

function createCardElement(card) {
    const cardDiv = document.createElement('div');
    cardDiv.className = `game-card ${card.category}`;
    cardDiv.addEventListener('click', () => showCardDetail(card));
    
    const categoryName = getCategoryDisplayName(card.category);
    
    cardDiv.innerHTML = `
        <div class="card-category ${card.category}">${categoryName}</div>
        <div class="card-title">${getCardTitle(card)}</div>
        <div class="card-content">${getCardDescription(card)}</div>
    `;
    
    return cardDiv;
}

function getCategoryDisplayName(category) {
    const names = {
        'personajes': 'Personaje',
        'artistas_referentes': 'Artista',
        'espacios_huergo': 'Espacio',
        'conflictos': 'Conflicto',
        'acciones_resistencia': 'Acción',
        'objetivos_dia_perfecto': 'Objetivo'
    };
    return names[category] || category;
}

function getCardTitle(card) {
    if (card.nombre) return card.nombre;
    if (card.lugar) return card.lugar;
    if (card.situacion) return card.situacion;
    if (card.accion) return card.accion;
    if (card.objetivo) return card.objetivo;
    return 'Sin título';
}

function getCardDescription(card) {
    if (card.carrera) return `${card.carrera} • ${card.personalidad}`;
    if (card.estilo) return `${card.epoca} • ${card.estilo}`;
    if (card.descripcion) return card.descripcion;
    if (card.motivacion) return card.motivacion;
    return '';
}

// Funciones para mostrar detalles de cartas
function showCardDetail(card) {
    let details = `${getCategoryDisplayName(card.category)}: ${getCardTitle(card)}\n\n`;
    
    if (card.category === 'personajes') {
        details += `Carrera: ${card.carrera}\nPersonalidad: ${card.personalidad}\nHobby: ${card.hobby}\nOrigen: ${card.origen}`;
    } else if (card.category === 'artistas_referentes') {
        details += `Época: ${card.epoca}\nEstilo: ${card.estilo}\nMensaje: ${card.mensaje}`;
    } else if (card.category === 'espacios_huergo') {
        details += `Descripción: ${card.descripcion}\nAmbiente: ${card.ambiente}`;
    } else if (card.category === 'conflictos') {
        details += `Descripción: ${card.descripcion}\nImpacto: ${card.impacto}`;
    } else if (card.category === 'acciones_resistencia') {
        details += `Descripción: ${card.descripcion}\nResultado: ${card.resultado}`;
    } else if (card.category === 'objetivos_dia_perfecto') {
        details += `Motivación: ${card.motivacion}`;
    }
    
    alert(details);
}

function showCards() {
    let allCardsInfo = "TUS CARTAS:\n\n";
    
    gameState.playerCards.forEach((card, index) => {
        allCardsInfo += `${index + 1}. ${getCategoryDisplayName(card.category)}: ${getCardTitle(card)}\n`;
        allCardsInfo += `   ${getCardDescription(card)}\n\n`;
    });
    
    alert(allCardsInfo);
}

// Nuevas cartas de resistencia
function drawResistanceCard() {
    const availableCards = gameData.acciones_resistencia.filter(action => 
        !gameState.playerCards.some(playerCard => playerCard.id === action.id)
    );
    
    if (availableCards.length === 0) {
        alert('No hay más acciones de resistencia disponibles');
        return;
    }
    
    const newCard = availableCards[Math.floor(Math.random() * availableCards.length)];
    gameState.playerCards.push({
        ...newCard,
        category: 'acciones_resistencia'
    });
    
    renderPlayerCards();
    alert(`Nueva carta obtenida: ${newCard.accion}`);
}

// Funciones de historia
function saveStory() {
    const storyText = document.getElementById('story-textarea').value.trim();
    
    if (!storyText) {
        alert('Por favor escribe tu historia antes de guardarla');
        return;
    }
    
    const story = {
        id: Date.now(),
        text: storyText,
        cards: [...gameState.playerCards],
        mode: gameState.selectedMode,
        timestamp: new Date().toLocaleString('es-ES')
    };
    
    gameState.savedStories.push(story);
    alert('Historia guardada correctamente');
}

function shareStory() {
    const storyText = document.getElementById('story-textarea').value.trim();
    
    if (!storyText) {
        alert('Por favor escribe tu historia antes de compartirla');
        return;
    }
    
    const shareText = `Mi Historia de Resistencia UNA:\n\n${storyText}\n\n#HistoriasResistenciaUNA #EducaciónPública`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Mi Historia de Resistencia UNA',
            text: shareText
        });
    } else {
        alert('Historia lista para compartir:\n\n' + shareText);
    }
}

function createStoryCard(story) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'story-card';
    
    const preview = story.text.substring(0, 150) + (story.text.length > 150 ? '...' : '');
    const mainCharacter = story.cards.find(card => card.category === 'personajes');
    const mainArtist = story.cards.find(card => card.category === 'artistas_referentes');
    const mainAction = story.cards.find(card => card.category === 'acciones_resistencia');
    
    cardDiv.innerHTML = `
        <h4>Historia de ${mainCharacter ? mainCharacter.nombre : 'Resistencia'}</h4>
        <p class="story-author">Creada el: ${story.timestamp}</p>
        <p class="story-preview">${preview}</p>
        <div class="story-tags">
            ${mainCharacter ? `<span class="tag tag-character">${mainCharacter.nombre}</span>` : ''}
            ${mainArtist ? `<span class="tag tag-artist">${mainArtist.nombre}</span>` : ''}
            ${mainAction ? `<span class="tag tag-action">${mainAction.accion}</span>` : ''}
        </div>
    `;
    
    cardDiv.addEventListener('click', () => {
        alert(`Historia completa:\n\n${story.text}`);
    });
    
    return cardDiv;
}

// Funciones de modal
function showRulesModal() {
    document.getElementById('rules-modal').classList.remove('hidden');
}

function hideRulesModal() {
    document.getElementById('rules-modal').classList.add('hidden');
}

// Inicialización y event listeners
document.addEventListener('DOMContentLoaded', () => {
    showScreen('welcome-screen');
    
    // Botones principales de navegación
    document.getElementById('start-game-btn').addEventListener('click', showModeSelection);
    document.getElementById('show-rules-btn').addEventListener('click', showRulesModal);
    document.getElementById('back-to-welcome-btn').addEventListener('click', showWelcome);
    document.getElementById('back-to-mode-btn').addEventListener('click', showModeSelection);
    document.getElementById('start-game-config-btn').addEventListener('click', startGame);
    document.getElementById('back-to-game-btn').addEventListener('click', showGame);
    
    // Selección de modalidad
    document.querySelectorAll('.mode-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const mode = e.currentTarget.getAttribute('data-mode');
            selectMode(mode);
        });
    });
    
    // Configuración del timer
    const timerCheckbox = document.getElementById('timer-enabled');
    timerCheckbox.addEventListener('change', function() {
        const timerConfig = document.querySelector('.timer-config');
        if (this.checked) {
            timerConfig.classList.add('enabled');
            timerConfig.style.display = 'block';
            gameState.timerEnabled = true;
        } else {
            timerConfig.classList.remove('enabled');
            timerConfig.style.display = 'none';
            gameState.timerEnabled = false;
        }
    });

    const timerDuration = document.getElementById('timer-duration');
    timerDuration.addEventListener('change', function() {
        gameState.timerDuration = parseInt(this.value);
    });
    
    // Botones del juego
    document.getElementById('show-cards-btn').addEventListener('click', showCards);
    document.getElementById('draw-resistance-btn').addEventListener('click', drawResistanceCard);
    document.getElementById('save-story-btn').addEventListener('click', saveStory);
    document.getElementById('share-story-btn').addEventListener('click', shareStory);
    document.getElementById('show-gallery-btn').addEventListener('click', showGallery);
    
    // Cerrar modales
    document.getElementById('close-rules-modal').addEventListener('click', hideRulesModal);
    
    // Event listeners para cerrar modales al hacer click en overlay o presionar escape
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            hideRulesModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideRulesModal();
        }
    });
    
    // Agregar historia de ejemplo a las historias guardadas
    const exampleStory = {
        id: 0,
        text: "Alex descubrió que el taller de grabado cerraría por falta de presupuesto. Inspirado por Milo Lockett y su mensaje de arte accesible, organizó un mural colectivo en las escaleras de la sede Huergo. La obra, que representaba la resistencia estudiantil, se volvió viral en redes sociales y logró que la comunidad se movilizara para salvar el taller. El objetivo de Alex era demostrar que el arte transforma vidas, y lo consiguió cuando vio a sus compañeros unidos por una causa común.",
        cards: [
            {id: "P01", nombre: "Alex", category: "personajes"},
            {id: "A01", nombre: "Milo Lockett", category: "artistas_referentes"},
            {id: "R02", accion: "Mural Colectivo", category: "acciones_resistencia"}
        ],
        mode: "individual",
        timestamp: "Ejemplo"
    };
    
    gameState.savedStories.push(exampleStory);
});

// Limpiar timer al salir
window.addEventListener('beforeunload', () => {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
});