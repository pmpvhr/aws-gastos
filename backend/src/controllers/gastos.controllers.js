const Gasto=require('../models/gastos');
const gastosControllers={};

//metodo GET
gastosControllers.getGastos= async(req, res)=>
{
    const gastos= await Gasto.find();
    res.json(gastos);   
}

//metodo POST
gastosControllers.addGasto= async(req,res)=>{
    const gasto=new Gasto({
        
        "tipo": req.body.tipo,            
        "monto":req.body.monto,
        "descripcion":req.body.descripcion
        });
    console.log(gasto);
    await gasto.save();
    res.json('status: Gasto guardado');
}

gastosControllers.editGasto=async(req,res)=>{
    const {_id}=req.params;
    const gasto={
        tipo: req.body.tipo,
        monto: req.body.monto,
        descripcion: req.body.descripcion
    };
    await Gasto.findByIdAndUpdate(_id, {$set:gasto},{new: true});
    res.json('status: Gasto actualizado');
}

gastosControllers.deleteGasto=async(req,res)=>{
    await Gasto.findByIdAndRemove(req.params.id);
    res.json('status: Gasto borrado');


}


module.exports=gastosControllers;

