const express= require('express');
const router=express.Router();

const gasto=require('../controllers/gastos.controllers');
const usuario=require('../controllers/usuarios.controllers');
const factura=require('../controllers/facturas.controllers');

router.get('/api/gastos',gasto.getGastos);
router.post('/api/gastos', gasto.addGasto);
//router.get('api/gastos/:id',gasto.getGasto);
router.put('api/gastos/:id',gasto.editGasto);
router.delete('api/gastos/:id', gasto.deleteGasto);


router.get('/api/usuarios',usuario.getUsuarios);
router.post('/api/usuarios', usuario.addUsuario);
//router.get('/api/usuarios/:id',gasto.getUsuario);
//router.put('/api/usuarios/:id',gasto.editUsuario);
//router.delete('/api/usuarios/:id', gasto.deleteUsuario);

router.get('/api/facturas',factura.getFacturas);
router.post('/api/facturas', factura.addFactura);

router.get('/api',(req, res) => {
  res.send('Bienvenido Backend Cálculo de Gastos')
});

router.get('/api/about', (req,res)=>{
    res.send('Acerca del sitio')
});

router.get('/api/contactos',(req,res)=>{
    res.sendFile('./backend/contacto.avif',{
        root:__dirname
    })
});

router.post('/api/calculos',(req,res)=>{
    console.log(req.body);
    res.send("Cálculo del impuesto a la renta");
});



router.use((req,res) =>{
    res.status(404).send('No se encontro la página')
});

module.exports=router;










//router.put('/misitio/gastos/:id',gasto.editGastos);
//router.delete('/misitio/gastos/:id',gasto.deleteGastos);
//router.put('/misitio/usuarios/:id',usuario.editUsuarios);
//router.delete('/misitio/usuarios/:id',usuario.deleteUsuarios);