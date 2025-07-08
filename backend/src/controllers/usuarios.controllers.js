const Usuario=require('../models/usuarios');
const usuariosControllers={};

//metodo GET
usuariosControllers.getUsuarios= async(req, res)=>
{   
    res.json(
    {
      usuarios:
    [{
        nombre:"Juan Perez",
        cedula: 1714032718,
        email:"jperez@gmail.com",
        periodo:2025,
        gastos:[
        {salud:320},{educacion:1320},{vivienda:320}],
        ingresos:25000
    },
    {
    nombre:"Ana Andrade",
    cedula: 1914032718,
    email:"aandrade@gmail.com",
    periodo:2020,
    gastos:[
      {salud:1320},{educacion:5320},{vivienda:3320}],
    ingresos:33000
  },
  {
    nombre:"Luis Mendez",
    cedula: 1714578718,
    email:"lmendez@gmail.com",
    periodo:2020,
    gastos:[
      {salud:2000},{educacion:2320},{vivienda:2000}],
    ingresos:18000
  }
  ]}

    );
}
//METODO POST
usuariosControllers.addUsuario= async(req,res)=>{
    console.log(req.body);
    res.send("Nuevo usuario registrado");    
}

module.exports=usuariosControllers;








// const empleados=await Empleado.find();
   // res.json(empleados);

  /*  const{nombre,cargo, departamento,sueldo}=req.body;
    const newEmpleado= new Empleado({nombre:nombre, cargo:cargo,
        departamento:departamento, sueldo:sueldo});
    console.log(newEmpleado);
    await newEmpleado.save();*/
