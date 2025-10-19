import foodModel from "../models/foodModel.js";
import fs from 'fs'

// add food item

const addFood = async (req, res) => {
    let image_filename = `${req.file.filename}`

    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    })
    try {
        await food.save();
        res.json({ success: true, message: "Food Added" })
    }
    catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}

// all food list

const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({ success: true, data: foods })
    }
    catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

// remove food item

const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id)
        fs.unlink(`uploads/${food.image}`, () => { })

        await foodModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food Removed" })
    }
    catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}

// get food by id

export const getFoodById = async (req, res) => {
    try {
        const id = req.params.id;
        const foodExist = await foodModel.findById(id);
        if (!foodExist) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(foodExist);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message })
    }
}



export { addFood, listFood, removeFood }