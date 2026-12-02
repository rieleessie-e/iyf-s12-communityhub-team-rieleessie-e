# Week 11 SQL Exercise
## Tables
- `users`: Stores user names and unique email addresses.
- `posts`: Stores post titles, content, and references to their authors.
## Queries demonstrated
- Creating tables with primary and foreign keys.
- Inserting users and posts.
- Selecting posts using `WHERE`.
- Sorting records using `ORDER BY`.
- Joining posts with their authors using `INNER JOIN`.
## SQL vs NoSQL
SQL databases are useful when data has structured relationships and consistency requirements, such as linking posts to users through foreign keys. NoSQL databases like MongoDB offer flexible document structures, which can be useful when application data varies in shape or is stored as related documents. CommunityHub can use MongoDB for its application API as required by the team assignment, while this exercise demonstrates relational SQL concepts using SQLite.
