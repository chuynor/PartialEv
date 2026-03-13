/*
// CSR 

const tasklist = document.getElementById("task-list");

//Array CSR
const tareasLocales = [
    "Tarea desde JS: Configurar entorno",
    "Tarea desde JS:_ Probar Live Server",
    "Tarea desde JS: Analizar el DOM",
];

function renderLocalTasks() {
    tasklist.innerHTML = "";
    tareasLocales.forEach(tarea => {
        const li = document.createElement("li");
        li.textContent = tarea;
        tasklist.appendChild(li);
    });
}

//renderLocalTasks();

async function fetchRemoteTasks() {
    const container = document.getElementById("app-content");

    //Mostrar estado de carga
    container.innerHTML = '<p class="loading">Cargando datos de la API externa....</p>'

    try {
            const response = await fetch('https://jasonplaceholder.typicode.com/posts?_limit=5');
            const posts = await response.json();

            //Limpiar contenedor y nueva lista
            container.innerHTML = '<ul id="task-list></ul>';
            const newList = document.getElementById('task-list');

            //Renderizar
            posts.forEach(post => {
                const li = document.createElement('li');
                li.innerHTML = `<strong>${post.title}</strong><br><small>${post.body}</small>`;
                newList.appendChild(li);
            })
        } catch (error) {ñ
            container.innerHTML = '<p style="color:red">Error al cargar los datos, tienes internet?</p>'
            console.error("Error en fecth: ", error);
    }
}

window.addEventListener('load', fetchRemoteTasks);*/

const form = document.getElementById('form-product');
const nameInput = document.getElementById('input-name');
const quantityInput = document.getElementById('input-quantity');
const statusDiv = document.getElementById('status-online');

//actualizar el estado
function updateOnlineStatus() {
    if (navigator.onLine) {
        statusDiv.textContent = ' Online';
        statusDiv.className = 'status online';
        console.log('Estás online');
    } else {
        statusDiv.textContent = ' Offline';
        statusDiv.className = 'status offline';
        console.log('Estás offline');
    }
}

window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);

//estado inicial
updateOnlineStatus();

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const quantity = quantityInput.value.trim();

    if(name !== "" && quantity !== ""){
        insertProductDB(name, quantity);
        nameInput.value = '';
        quantityInput.value = '';
        nameInput.focus();
    }
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
        .then(reg => {
            console.log("Service Worker registered");
        })
        .catch(err => {
            console.log("Service Worker error", err);
        });
    });
}