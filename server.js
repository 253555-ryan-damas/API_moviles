const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Usuario administrador precargado por defecto
let usuarios = [
    {
        id: "admin-1",
        nombre: "Administrador SkateShop",
        email: "admin@skateshop.com",
        password: "admin123",
        rol: "admin"
    }
];

let productos = [
    { id: "1", nombre: "Tabla Creature Logo 8.25", categoria: "Tabla", precio: 1200.0, stock: 5, esImportado: true },
    { id: "2", nombre: "Ruedas Spitfire Formula Four 56mm 99a", categoria: "Ruedas", precio: 850.0, stock: 12, esImportado: false }
];

// --- Endpoints de Productos (CRUD) ---
app.get('/productos', (req, res) => {
    res.json(productos);
});

app.post('/productos', (req, res) => {
    const { id, nombre, categoria, precio, stock, esImportado } = req.body;
    const nuevoProducto = {
        id: id || Date.now().toString(),
        nombre,
        categoria,
        precio: Number(precio),
        stock: Number(stock),
        esImportado: Boolean(esImportado)
    };
    productos.push(nuevoProducto);
    res.status(201).json(nuevoProducto);
});

app.put('/productos/:id', (req, res) => {
    const { id } = req.params;
    const index = productos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    const { nombre, categoria, precio, stock, esImportado } = req.body;
    productos[index] = {
        ...productos[index],
        nombre: nombre ?? productos[index].nombre,
        categoria: categoria ?? productos[index].categoria,
        precio: precio !== undefined ? Number(precio) : productos[index].precio,
        stock: stock !== undefined ? Number(stock) : productos[index].stock,
        esImportado: esImportado !== undefined ? Boolean(esImportado) : productos[index].esImportado
    };

    res.json(productos[index]);
});

app.delete('/productos/:id', (req, res) => {
    const { id } = req.params;
    const index = productos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    const eliminado = productos.splice(index, 1)[0];
    res.json({ mensaje: "Producto eliminado", producto: eliminado });
});

// --- Endpoints de Usuarios y Login ---
app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

app.post('/usuarios', (req, res) => {
    const { id, nombre, email, password, rol } = req.body;
    const nuevoUsuario = {
        id: id || Date.now().toString(),
        nombre,
        email,
        password,
        rol: rol || "cliente"
    };
    usuarios.push(nuevoUsuario);
    res.status(201).json(nuevoUsuario);
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const usuario = usuarios.find(u => u.email === email && u.password === password);

    if (!usuario) {
        return res.status(401).json({ mensaje: "Credenciales incorrectas" });
    }

    res.json({
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol || "cliente"
    });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`API Express corriendo en el puerto ${port}`);
});