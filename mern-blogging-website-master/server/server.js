import express from  'express';
import mongoose from 'mongoose';
import 'dotenv/config'
import bcrypt from 'bcrypt';
import { nanoid } from 'nanoid';
import jwt from 'jsonwebtoken';
import cors from 'cors';


import User from './Schema/User.js';
import Blog from './Schema/Blog.js';

const server = express();
let PORT =3000;

let emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/; 
let passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,20}$/; 

server.use(express.json());
server.use(cors());

mongoose.connect(process.env.DB_location, {
    autoIndex:true,
})
const formatDatatoSend = (user) =>{

    const access_token=jwt.sign({ id: user._id}, process.env.SECRET_ACCESS_KEY)

    return {
        profile_img: user.personal_info.profile_img,
        username: user.personal_info.username,
        fullname: user.personal_info.fullname
    }
}

const generateUsername = async (email) =>{
      let username = email.split("@")[0] ;

      let isUsernameUnique = await User.exists({"personal_info.usermname": username}).then((result)=> result)

      isUsernameUnique ? username += nanoid().substring(0, 5):""
      return username
}

// Improved Signup Route
server.post("/signup", async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    if (!fullname || fullname.length < 3) {
      return res.status(400).json({ error: "Fullname must be at least 3 letters long" });
    }
    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({ error: "Valid email is required" });
    }
    if (!password || !passwordRegex.test(password)) {
      return res.status(400).json({ error: "Password should be 6 to 20 characters long with a numeric, 1 lowercase and 1 uppercase letter" });
    }
    // Check for existing email
    const existingUser = await User.findOne({ "personal_info.email": email });
    if (existingUser) {
      return res.status(409).json({ error: "Email already registered" });
    }
    // Generate unique username
    let username = email.split("@")[0];
    let isUsernameUnique = await User.exists({ "personal_info.username": username });
    if (isUsernameUnique) username += nanoid().substring(0, 5);
    // Hash password
    const hashed_password = await bcrypt.hash(password, 10);
    const user = new User({
      personal_info: { fullname, email, password: hashed_password, username }
    });
    await user.save();
    // Return JWT and user info
    const access_token = jwt.sign({ id: user._id }, process.env.SECRET_ACCESS_KEY);
    return res.status(201).json({
      token: access_token,
      user: {
        id: user._id,
        profile_img: user.personal_info.profile_img,
        username: user.personal_info.username,
        fullname: user.personal_info.fullname,
        email: user.personal_info.email
      }
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error. Please try again." });
  }
});

// Improved Signin Route
server.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const user = await User.findOne({ "personal_info.email": email });
    if (!user) {
      return res.status(404).json({ error: "Email not found" });
    }
    const isMatch = await bcrypt.compare(password, user.personal_info.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Incorrect password" });
    }
    const access_token = jwt.sign({ id: user._id }, process.env.SECRET_ACCESS_KEY);
    return res.status(200).json({
      token: access_token,
      user: {
        id: user._id,
        profile_img: user.personal_info.profile_img,
        username: user.personal_info.username,
        fullname: user.personal_info.fullname,
        email: user.personal_info.email
      }
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error. Please try again." });
  }
});

// BLOG CRUD ENDPOINTS

// Create a new blog
server.post('/blogs', async (req, res) => {
    try {
        const { title, banner, des, content, tags, author } = req.body;
        if (!title || !content || !author) {
            return res.status(400).json({ error: 'Title, content, and author are required.' });
        }
        const blog = new Blog({
            blog_id: nanoid(),
            title,
            banner,
            des,
            content,
            tags,
            author
        });
        await blog.save();
        // Optionally, add blog to user's blogs array
        await User.findByIdAndUpdate(author, { $push: { blogs: blog._id } });
        res.status(201).json(blog);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all blogs
server.get('/blogs', async (req, res) => {
    try {
        const blogs = await Blog.find().populate('author', 'personal_info.username personal_info.fullname personal_info.profile_img');
        res.json(blogs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get a single blog by ID
server.get('/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate('author', 'personal_info.username personal_info.fullname personal_info.profile_img');
        if (!blog) return res.status(404).json({ error: 'Blog not found' });
        res.json(blog);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete a blog by ID
server.delete('/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) return res.status(404).json({ error: 'Blog not found' });
        // Optionally, remove blog from user's blogs array
        await User.findByIdAndUpdate(blog.author, { $pull: { blogs: blog._id } });
        res.json({ message: 'Blog deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

server.listen(PORT , ()=> {
    console.log('listening on port ->' + PORT);
})