import mongoose from "mongoose";

const appointementSchema= new mongoose.Schema({
    patient:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Patient",
        required: true
    },
    doctor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Doctor",
        required: true
    },
    date:{
        type:Date,
        required:true
    },
    reason:{
        type:String,
        required:true
    },
    status:{
        type: String,
        enum:["scheduled", "completed", "cancelled"],
        default: "scheduled"
    }
},{timestamps:true})


export const Appointement = mongoose.model("Appointement",appointementSchema)
