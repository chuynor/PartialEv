let db;
const request = indexedDB.open('InventarioDB', 1);

//Verification DB
request.onupgradeneeded = (event) => {
    db = event.target.result;
    if(!db.objectStoreNames.contains('products')){
        db.createObjectStore('products', {keyPath: 'id', autoIncrement: true});
    }
}

request.onsuccess = (event) => {
    db = event.target.result;
    console.log('IndexDB ready');
    showProducts(); //Show task list
}

function insertProductDB(name, quantity) {
    const transaction = db.transaction(['products'], 'readwrite');
    const store = transaction.objectStore('products');

    const newProduct = {
        name: name,
        quantity: quantity,
        Date: new Date().toLocaleDateString()
    };

    const query = store.add(newProduct);

    query.onsuccess = () => {
        console.log('Products saved in DB');
        showProducts();
    }
}

function showProducts() {
    const ListaUL = document.getElementById('list-products');
    ListaUL.innerHTML = ''; //Clean html

    const transaction = db.transaction(['products'], 'readonly');
    const store = transaction.objectStore('products');
    const cursorRequest = store.openCursor();

    cursorRequest.onsuccess = (event) => {
        const cursor = event.target.result;
        if(cursor){
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${cursor.value.name}</span> 
                <span>${cursor.value.quantity}</span>    
                <small>${cursor.value.Date}</small>         
            `;
            ListaUL.appendChild(li);
            cursor.continue();
        }
    }
}