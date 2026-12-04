
const store = require('../data/store');

// GET all posts
const getAllPosts = (req, res) => {
    let result = [...store.posts];

    const { author, search, sort, page = 1, limit = 10 } = req.query;

    if (author) {
        result = result.filter(post =>
            post.author.toLowerCase().includes(author.toLowerCase())
        );
    }

    if (search) {
        result = result.filter(post =>
            post.title.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (sort === 'newest') {
        result.sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        );
    } else if (sort === 'popular') {
        result.sort((a, b) => b.likes - a.likes);
    }

    const currentPage = Math.max(1, parseInt(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const startIndex = (currentPage - 1) * pageLimit;

    res.json({
        total: result.length,
        page: currentPage,
        limit: pageLimit,
        posts: result.slice(startIndex, startIndex + pageLimit)
    });
};

// GET single post
const getPostById = (req, res) => {
    const post = store.posts.find(p => p.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    res.json(post);
};

// CREATE post
const createPost = (req, res) => {
    const { title, content, author } = req.body;

    const newPost = {
        id: store.nextId++,
        title: title.trim(),
        content: content.trim(),
        author: author.trim(),
        createdAt: new Date().toISOString(),
        likes: 0
    };

    store.posts.push(newPost);

    res.status(201).json(newPost);
};

// UPDATE post
const updatePost = (req, res) => {
    const post = store.posts.find(p => p.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    const { title, content } = req.body;

    if (title !== undefined) {
        if (typeof title !== 'string' || title.trim().length < 3) {
            return res.status(400).json({ error: 'Title must be at least 3 characters' });
        }
        post.title = title.trim();
    }

    if (content !== undefined) {
        if (typeof content !== 'string' || content.trim().length < 10) {
            return res.status(400).json({ error: 'Content must be at least 10 characters' });
        }
        post.content = content.trim();
    }

    post.updatedAt = new Date().toISOString();

    res.json(post);
};

// DELETE post
const deletePost = (req, res) => {
    const index = store.posts.findIndex(p => p.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ error: 'Post not found' });
    }

    store.posts.splice(index, 1);

    res.status(204).send();
};

// LIKE post
const likePost = (req, res) => {
    const post = store.posts.find(p => p.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    post.likes++;

    res.json(post);
};

// GET comments
const getComments = (req, res) => {
    const post = store.posts.find(p => p.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    const comments = store.comments.filter(
        comment => comment.postId === post.id
    );

    res.json(comments);
};

// CREATE comment
const createComment = (req, res) => {
    const post = store.posts.find(p => p.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }

    const { content, author } = req.body;

    if (!content || typeof content !== 'string' || content.trim().length < 2 || !author || typeof author !== 'string' || !author.trim()) {
        return res.status(400).json({
            error: 'Valid comment content and author are required'
        });
    }

    const comment = {
        id: store.nextCommentId++,
        postId: post.id,
        content: content.trim(),
        author: author.trim(),
        createdAt: new Date().toISOString()
    };

    store.comments.push(comment);

    res.status(201).json(comment);
};

// DELETE comment
const deleteComment = (req, res) => {
    const index = store.comments.findIndex(
        comment =>
            comment.id === Number(req.params.commentId) &&
            comment.postId === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({ error: 'Comment not found' });
    }

    store.comments.splice(index, 1);

    res.status(204).send();
};

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    likePost,
    getComments,
    createComment,
    deleteComment
};
