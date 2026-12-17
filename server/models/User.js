
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;



/* 
MongoDB automatically har document ko ek unique _id deta hai.

{
  name: "Arpit",
  email: "arpit@gmail.com"
}
  

MongoDB automatically ise aise store karega:
{
  _id: ObjectId("675a8f1234567890abcdef12"), => is id ko use krke ham jis user ke jo project honge vo show krna wala hai . A user ke project A ho . B a ke projects na dekh sakha . 
  name: "Arpit",
  email: "arpit@gmail.com"
}*/



