const User = require("../model/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

//  {============================================== getuser  ============================================}

exports.getuser = async (req, res) => {
  try {
    const userget = await User.find().sort({ createdAt: -1 });
    res.json(userget);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

//  {============================================== createUser  ============================================}

exports.crateUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedpass = await bcrypt.hash(password, 10);

    const user = new User({ name, email, password: hashedpass });
    await user.save();
    
    const userData = { id: user._id, name, email, isAdmin: false };
    console.log("user: ",user)
    res.status(201).json({
      msg: "User regiseter successfully",
      user: { name: user.name, email: user.email },
      token: jwt.sign(userData, process.env.JWT_SECRET, { expiresIn: "1d" }),
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

//  {============================================== loginUser  ============================================}

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("email :", email);
    console.log("password :", password);

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Email address not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Incorrect password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({
      msg: "Login successful",
      user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin },
      token,
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

//  {============================================== updateUser  ============================================}

exports.updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await User.findByIdAndUpdate(userId, req.body, {
      new: true,
    });
    res.status(200).json({
      msg: "Update user successful",
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
