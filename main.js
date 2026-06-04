const entradaUsuario = {
    nombre: 'Henry',
    apellido: 'Morales',
    email: 'henrymorales@hotmail.com',
    telefono: 54982345,
    ciudad: 'Villa Nueva',
    pais: 'Guatemala',
    activo: true
};

const {
    nombre,
    apellido,
    email: correo,
    telefono: contacto,
    ciudad,
    pais,
    activo
} = entradaUsuario;


const usuarioFormateado = {
    identidad: {
        ...{ nombre, apellido }
    },
    contacto: {
        ...{ correo, contacto }
    },
    ubicacion: {
        ...{ ciudad, pais }
    },
    activo
};

console.log(entradaUsuario);