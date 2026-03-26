
import mongoose from "mongoose";
const { Schema } = mongoose;
import dotenv from "dotenv";
dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Database connected successfully"))
  .catch((err) => console.log("Error: ", err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  isActive: Boolean,
  tags: [String],
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);

async function runQuery() {
  try {
    const newUser = new User({
      name: "Abdulmueez",
      email: "abdulmueez1234@gmail.com",
      age: 30,
      isActive: true,
      tags: ["Developer", "Designer"],
    });
    await newUser.save();
    
    console.log("Created New User", newUser);
  } catch (e) {
    console.log("Error: ", e);
  } finally {
    await mongoose.connection.close();
  }
}

runQuery();
