import mongoose from "mongoose";

const connectDB = async (req, res) => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log("MONGO_DB connection succesfully 🚀");
    console.log("Database:", connection.connection.name);
    console.log("Host:", connection.connection.host);
  } catch (error) {
    console.log("MONGO_DB connection error: ", error.message);
    process.exit(1);
  }
};
export default connectDB;
