const mongoose = require("mongoose");
const Employee=require('./app/models/employeeSchema')
const data=require('./app/data/employeeData.json')

mongoose.connect("mongodb+srv://ranitofficial1234_db_user:ydeBce0P1kanXGND@cluster0.potxwmo.mongodb.net/")
 const seedDB=async()=>{
    try {
        await Employee.deleteMany();  
        await Employee.insertMany(data);
        console.log("✅ Data inserted successfully");
    process.exit();
    } catch (error) {
        console.log("❌ Error:", error);
        process.exit(1);
    }
 }
 seedDB();