import mongoose from "mongoose";

const medicinesSchema= new mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    dosage:{
        type:String,
        required: true
    }
}) 

const prescriptionSchema= new mongoose.Schema({
    patient:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Patient"
    },
    doctor:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Doctor"
    },
    medicine:{
        type: [medicinesSchema],
        required: true
    },
    notes:{
        type: String,
        required: true
    },
    date:{
        type:Date,
        required: true
    }
},{timestamps:true})


export const Prescription = mongoose.model("Prescription",prescriptionSchema)
