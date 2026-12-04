const User = require('../models/User');
const Post = require('../models/Post');
const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role
      }
    });
  } catch (error) {
    next(error);
  }
};
const updateMe = async (req, res, next) => {
  try {
    const updates = {};
    if (typeof req.body.name === 'string') {
      if (req.body.name.trim().length < 2) {
        return res.status(400).json({
          success: false,
          message: 'Name must contain at least 2 characters'
        });
      }
      updates.name = req.body.name.trim();
    }
    if (typeof req.body.email === 'string') {
      const email = req.body.email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email address'
        });
      }
      updates.email = email;
    }
    if (!Object.keys(updates).length) {
      return res.status(400).json({
        success: false,
        message: 'Provide a valid name or email to update'
      });
    }
    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    );
    res.status(200).json({
      success: true,
      message: 'Profile updated',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists'
      });
    }
    next(error);
  }
};
const getUserPosts = async (req, res, next) => {
  try {
    const posts = await Post.find({ author: req.params.id })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: posts.length,
      posts
    });
  } catch (error) {
    next(error);
  }
};
module.exports = { getMe, updateMe, getUserPosts };
