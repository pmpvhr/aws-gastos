const mongoose=require('mongoose');
mongoose.set('strictQuery', false);

const URI='mongodb://127.0.0.1/gastos';

mongoose.connect(URI)
.then(db=> console.log('BD conectada'))
.catch(err => console.error(err));

module.exports=mongoose;





//const URI='mongodb+srv://mongoatlas:admin2024@cluster0.wqxfbp8.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'