const mongoose=require('mongoose');

//const URI='mongodb://127.0.0.1/bd_gastos';
const URI='mongodb+srv://pmpvhr:admin2024@cluster0.maogajl.mongodb.net/?appName=Cluster0';
mongoose.connect(URI)
.then(db=> console.log('BD conectada'))
.catch(err => console.error(err));

module.exports=mongoose;





//const URI='mongodb+srv://mongoatlas:admin2024@cluster0.wqxfbp8.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'