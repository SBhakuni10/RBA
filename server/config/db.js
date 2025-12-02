import mongoose from 'mongoose';

const mongoDB = async () => {
  const mongoURL = process.env.MONGO_URL;
 
  
  try {
    await mongoose.connect(mongoURL);
    console.log("Connected to database");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
  }
};

export default mongoDB;
