import User from "../models/userModel.js";

export const create = async (req, res) => {
  try {
    const newUser = new User(req.body); // here object/ Mongoose document is being created here
    const { email } = newUser;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exist" });
    }
    await newUser.save();
    res
      .status(200)
      .json({ status: true, message: "User created successfully." });
  } catch (error) {
    res.status(500).json({
      errorMessage: error.message,
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const usersData = await User.find();
    if (!usersData || usersData.length === 0) {
      return res.status(404).json({ message: "User data not found" });
    }
    res.status(200).json({
      status: true,
      data: usersData,
    });
  } catch (error) {
    res.status(500).json({
      errorMessage: error.message,
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ status: true, data: userData });
  } catch (error) {
    res.status(500).json({
      errorMessage: error.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id);
    if (!userExist) {
      return res.status(404).json({ message: "User not found" });
    }
    const updatedData = await User.findByIdAndUpdate(id, req.body, {
      new: true, // this specifies that function should return the updated document not the original one
    });
    return res.status(200).json({
      status: true,
      message: "User updated successfully!",
    });
  } catch (error) {
    res.status(500).json({
      errorMessage: error.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }
    await User.findByIdAndDelete(id);
    return res
      .status(200)
      .json({ status: true, message: "User deleted successfully." });
  } catch (error) {
    res.status(500).json({
      errorMessage: error.message,
    });
  }
};
