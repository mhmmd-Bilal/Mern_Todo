import Users from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const registerUser = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    const salt = await bcrypt.genSalt(10);
    const encryptedPassword = await bcrypt.hash(password, salt);

    const userExists = await Users.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "user already exists" });
    }

    const user = await Users.create({
      name,
      email,
      password: encryptedPassword,
    });

    res.status(201).json(user);
  } catch (error) {}
};

const loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    const user = await Users.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      
      const token = jwt.sign({ userId: user._id }, "key", { expiresIn: "30d" });

      res.cookie("todoToken", token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      });

      res.json({
        message: "Login Success",
        data: {
          name: user.name,
          email: user.email,
          id: user._id,
        },
      });
    } else {
      res.status(404).json({ message: "account not matched" });
    }
  } catch (error) {}
};

const logoutUser = async(req,res)=>{
    try {
     res.cookie("todoToken", "", {
        httpOnly: true,
        expires : new Date(0)
      });

      res.json({message : "logout success"})
    } catch (error) {
        
    }
}

export { registerUser,loginUser,logoutUser };
