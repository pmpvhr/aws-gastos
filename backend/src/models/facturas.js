const mongoose = require('mongoose');

// 1. Sub-esquema para los gastos (va dentro de la factura)
const GastoSchema = new mongoose.Schema({
  tipo: {
    type: String,
    required: true,
    enum: ['Alimentacion', 'Vivienda', 'Salud', 'Educacion', 'Vestimenta', 'Turismo'], // Tipos permitidos
    trim: true
  },
  deducible: {
    type: Boolean,
    default: true
  },
  descripcion: {
    type: String,
    required: true,
    trim: true
  },
  valor: {
    type: Number,
    required: true,
    min: [0, 'El valor del gasto no puede ser negativo'] // Evita números negativos
  }
}, { _id: false }); // '_id: false' evita que MongoDB genere un ID para cada gasto individual

// 2. Esquema principal para las Facturas
const FacturaSchema = new mongoose.Schema({
  ruc_emisor: {
    type: String,
    required: true,
    trim: true,
    match: [/^\d{13}$/, 'El RUC debe tener exactamente 13 dígitos'] // Validación con expresión regular
  },
  // Relación con la colección de personas
  persona_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Persona', // Nombre del modelo de personas
    required: true
  },
  // Dato duplicado por rendimiento (Denormalización)
  persona_nombre: {
    type: String,
    required: true,
    trim: true
  },
  // Arreglo que contiene múltiples gastos usando el sub-esquema
  gastos: [GastoSchema],
  
  total_factura: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  fecha_registro: {
    type: Date,
    default: Date.now // Guarda la fecha actual automáticamente
  }
}, {
  versionKey: false // Elimina el campo '__v' que Mongoose añade por defecto
});

// 3. Crear y exportar el modelo
const Factura = mongoose.model('Factura', FacturaSchema);
module.exports = Factura;
