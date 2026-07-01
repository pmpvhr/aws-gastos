const Factura=require('../models/facturas');
const facturasControllers={};

//metodo GET
facturasControllers.getFacturas= async(req, res)=>
{
    const facturas= await Factura.find();
    res.json(facturas);   
}

//metodo POST
facturasControllers.addFactura= async(req,res)=>{
   // try {
  //  const { ruc_emisor, persona_id, persona_nombre, gastos } = req.body;

    // 1. Validar que el arreglo de gastos no venga vacío
   // if (!gastos || !Array.isArray(gastos) || gastos.length === 0) {
   //   return res.status(400).json({ 
 //       error: 'Debe incluir al menos un gasto en la factura.' 
  //    });
 //   }

    // 2. Calcular automáticamente el total de la factura sumando los gastos
    const total_factura = gastos.reduce((acumulado, gasto) => {
      return acumulado + (Number(gasto.valor) || 0);
    }, 0);

    // 3. Crear la instancia del documento con los datos recibidos y el total calculado
    const nuevaFactura = new Factura({
      ruc_emisor,
      persona_id,
      persona_nombre,
      gastos,
      total_factura: Number(total_factura.toFixed(2)) // Redondea a 2 decimales
    });
 
    const facturaGuardada = await nuevaFactura.save();
    res.status(201).json({
      mensaje: 'Factura registrada exitosamente',
      data: facturaGuardada
    });

 // } catch (error) {
    // Captura errores de validación de Mongoose (ej: RUC inválido, valores negativos, etc.)
  //  if (error.name === 'ValidationError') {
  //    const mensajes = Object.values(error.errors).map(val => val.message);
 //     return res.status(400).json({ error: 'Error de validación', detalles: mensajes });
 //  }
// Captura cualquier otro error del servidor
    res.status(500).json({ 
      error: 'Hubo un problema interno en el servidor',
      detalles: error.message 
    });
 // }
}

module.exports = facturasControllers;
