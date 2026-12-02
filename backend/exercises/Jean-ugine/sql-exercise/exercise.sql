PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
);

CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    user_id INTEGER NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

INSERT INTO users (name, email) VALUES
('Eugine', 'eugine@example.com'),
('Grace', 'grace@example.com'),
('David', 'david@example.com');

INSERT INTO posts (title, content, user_id) VALUES
('First Community Post', 'Welcome to our community.', 1),
('Learning SQL', 'Practicing database queries.', 2),
('Team Collaboration', 'Working together on projects.', 1),
('Career Advice', 'Share opportunities and ideas.', 3);

-- Select posts belonging to user 1
SELECT * FROM posts
WHERE user_id = 1;

-- Display posts ordered newest first
SELECT * FROM posts
ORDER BY created_at DESC;

-- Join posts with their authors
SELECT
    posts.title,
    posts.content,
    users.name AS author
FROM posts
INNER JOIN users ON posts.user_id = users.id;
