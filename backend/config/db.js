import mongoose from "mongoose";

export const connectDB = async ()=> {
    await mongoose.connect('mongodb+srv://bhumilkotadiya:72010@cluster0.xsfdbgs.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}
