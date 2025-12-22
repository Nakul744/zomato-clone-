//here we require mongoose
const mongoose= require('mongoose');



//here we create userschema
const userSchema=new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String
    }
},
{
    timestamps:true
})

//here we create usermodel 
const userModel=mongoose.model('user',userSchema);


//here we export the user model 
module.exports=userModel;