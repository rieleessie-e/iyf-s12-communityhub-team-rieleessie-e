const prisma = require('../config/prisma');

// Create a post
const createPost = async (req, res) => {
  try {
    const { title, content, authorId } = req.body;

    if (!title || !content || !authorId) {
      return res.status(400).json({
        message: 'Title, content and authorId are required'
      });
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId
      }
    });

    res.status(201).json({
      message: 'Post created successfully',
      post
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create post',
      error: error.message
    });
  }
};

// Get all posts
const getPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: {
        author: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch posts',
      error: error.message
    });
  }
};
// Get single post by id
const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await prisma.post.findUnique({
      where: { id: Number(id) },
      include: {
        author: {
          select: { id: true, name: true }
        }
      }
    });
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch post', error: error.message });
  }
};

// Update post
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const existing = await prisma.post.findUnique({ where: { id: Number(id) } });
    if (!existing) {
      return res.status(404).json({ message: 'Post not found' });
    }
    const updated = await prisma.post.update({
      where: { id: Number(id) },
      data: { title, content }
    });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update post', error: error.message });
  }
};

// Delete post
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await prisma.post.findUnique({ where: { id: Number(id) } });
    if (!existing) {
      return res.status(404).json({ message: 'Post not found' });
    }
    await prisma.post.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete post', error: error.message });
  }
};


  
  
  module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost
};
