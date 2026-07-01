const mongoose=require('mongoose');
const {Schema}=mongoose;

const GastosSchema=new Schema({  
    
    tipo:{type: String, required: true,
    enum: ['Alimentacion', 'Vivienda', 'Salud', 'Educacion', 'Vestimenta', 'Turismo'], // Tipos permitidos
    trim: true},
    monto:{type:Number, required:false},
    descripcion:{type:String, required:false},
    createdAt: {type:Date, default:Date.now}
})

module.exports=mongoose.model('Gasto',GastosSchema);