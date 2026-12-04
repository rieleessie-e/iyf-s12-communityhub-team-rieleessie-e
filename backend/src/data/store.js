
const store = {
    posts: [
        {
            id: 1,
            title: "Getting Started with KaziConnect",
            content: "A platform connecting job seekers with opportunities.",
            author: "Blessing",
            createdAt: new Date().toISOString(),
            likes: 5
        },
        {
            id: 2,
            title: "Welcome to Our Community",
            content: "Discover new opportunities and connect with employers.",
            author: "Admin",
            createdAt: new Date().toISOString(),
            likes: 10
        }
    ],

    users: [],
    comments: [],

    nextId: 3,
    nextUserId: 1,
    nextCommentId: 1
};

module.exports = store;
