const mongoose=require('mongoose');
mongoose.connect('mongodb+srv://manansancheti02_db_user:onIDfdh0E4L2y06G@manan-cluster.gwo6w4x.mongodb.net/?appName=manan-cluster')

const db=mongoose.connection;
db.on("connected",()=>{
    console.log("MongoDB connected successfully");
});
db.on("disconnected",()=>{
    console.log("MongoDB disconnected ");
});
db.on("error",(error)=>{
    console.log("MongoDB connection error:",error);
});


module.exports=db;

