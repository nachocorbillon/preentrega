
const API_URL = 'https://fakestoreapi.com/products';


async function consultarTodos() {
try {
    const response = await fetch(API_URL);
    const productos = await response.json();
    console.log(productos);
} catch (error) {console.log('Error:', error);}
}

async function consultarProducto(productId) {
try {
    const response = await fetch(`${API_URL}/${productId}`);
    const producto = await response.json();
    console.log(producto);
} catch (error) {console.log('Error:', error);}
}


async function crearProductoNuevo(title, price, category) {
try {
    const nuevoProducto = {title, price: parseFloat(price), category};
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json',},
        body: JSON.stringify(nuevoProducto),
    });
    const productoCreado = await response.json();
    console.log('Producto creado:', productoCreado);
} catch (error) {console.log('Error:', error);}
}

async function eliminarProducto(productId) {
try {
    const response = await fetch(`${API_URL}/${productId}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        console.log('Error al eliminar el producto');
    }
    console.log(`Producto con ID ${productId} eliminado exitosamente.`);
} catch (error) {console.log('Error:', error);}
}


function recibeComando() {
const args = process.argv.slice(2);  const [comando, recurso] = args; 
switch (comando) {
case 'GET':
    if (recurso === 'products') {
        consultarTodos();
    } else if (recurso.startsWith('products/')) {
        const productId = recurso.split('/')[1];
        consultarProducto(productId);
    } else console.log('Error de sintaxis');
    break;
case 'POST':
    if (recurso === 'products' && args.length === 5) {
        const [_, title, price, category] = args;
        crearProductoNuevo(title, price, category);
    } else console.log('Error de sintaxis');
    break;
case 'DELETE':
    if (recurso.startsWith('products/')) {
        const productId = recurso.split('/')[1];
        eliminarProducto(productId);
    } else console.log('Error de sintaxis');
    break;
default:
    console.log('Error de sintaxis');
    break;
}}


recibeComando();