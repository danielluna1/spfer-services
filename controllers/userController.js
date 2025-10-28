const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// POST /api/register
async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    // Validación de campos
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "Faltan datos" });
    }

    // Verificar duplicado
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ msg: "El usuario ya existe" });
    }

    // Cifrar contraseña
    const hashed = await bcrypt.hash(password, 10);

    // Guardar usuario
    const newUser = new User({
      name,
      email,
      password: hashed
    });

    await newUser.save();

    res.status(201).json({ msg: "Usuario registrado correctamente" });
  } catch (err) {
    console.error("Error en register:", err);
    res.status(500).json({ msg: "Error en el registro" });
  }
}

// POST /api/login
async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Validación básica
    if (!email || !password) {
      return res.status(400).json({ msg: "Faltan credenciales" });
    }

    // Buscar usuario
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    // Comparar contraseña
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) {
      return res.status(400).json({ msg: "Contraseña incorrecta" });
    }

    // Generar token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      "claveSecreta123",          // luego esto va en variable de entorno
      { expiresIn: "1h" }
    );

    res.json({ msg: "Inicio de sesión exitoso", token });
  } catch (err) {
    console.error("Error en login:", err);
    res.status(500).json({ msg: "Error en el inicio de sesión" });
  }
}

module.exports = { register, login };
