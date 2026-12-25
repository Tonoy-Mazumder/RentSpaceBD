import User from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const registerUser = async (userData) => {
  // Implementation for user registration
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    throw new Error("User already exists");
  }
  const hashedPassword = await bcrypt.hash(userData.password, 10);

  const user = await User.create({
    ...userData,
    password: hashedPassword,
  });

  return { user: user.toObject(),token:signToken(user._id) };
};
export const loginUserService = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new Error("Invalid email or password"),{ statusCode: 401 };
  }
  return { user: user.toObject(), token: signToken(user._id) };
};

const signToken = (id) => {
  return jwt.sign(
    {
      id,
    },
    process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXPIRED || '7d'
    }
  );
};
