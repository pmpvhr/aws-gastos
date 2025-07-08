const mongoose=require('mongoose');
const {Schema}=mongoose;

const UsuariosSchema=new Schema({ 
    
    nombre:{type:String, required:true},
    cedula:{type:String, required:true},
    email:{type:String, required:true},
    periodo:{type:Number, required:true},
    gastos:{type:Array,required:true},
    ingresos:{type:Number, required:true}
})

module.exports=mongoose.model('Usuario',UsuariosSchema);