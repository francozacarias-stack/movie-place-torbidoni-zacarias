const DB_NAME = 'movieplace-db'
const STORE_NAME = 'favoritos'
const DB_VERSION = 1

function abrirDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
        })
      }
    }

    request.onsuccess = () => resolve(request.result)

    request.onerror = () => reject(request.error)
  })
}

export async function obtenerFavoritos() {
  const db = await abrirDB()

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')

    const store = tx.objectStore(STORE_NAME)

    const request = store.getAll()

    request.onsuccess = () => resolve(request.result)

    request.onerror = () => reject(request.error)
  })
}

export async function esFavorito(id) {
  const db = await abrirDB()

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')

    const store = tx.objectStore(STORE_NAME)

    const request = store.get(id)

    request.onsuccess = () => resolve(!!request.result)

    request.onerror = () => reject(request.error)
  })
}

export async function agregarFavorito(pelicula) {
  const db = await abrirDB()

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')

    tx.objectStore(STORE_NAME).put(pelicula)

    tx.oncomplete = () => resolve()

    tx.onerror = () => reject(tx.error)
  })
}

export async function eliminarFavorito(id) {
  const db = await abrirDB()

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')

    tx.objectStore(STORE_NAME).delete(id)

    tx.oncomplete = () => resolve()

    tx.onerror = () => reject(tx.error)
  })
}
