//require mongoose  package
const mongoose=require('mongoose');

//write the foodpartner schema
const foodPartnerSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    }
    ,email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
})

//create a foodpartner model
const foodPartnerModel=mongoose.model("foodpartner",foodPartnerSchema);


//here we export this foodpartner model 
module.exports=foodPartnerModel;