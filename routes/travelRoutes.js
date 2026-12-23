const express = require("express");
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

let posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"],
  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"],
  },
];

let nextId = 3;

router.get("/api/posts", (req, res) => {
  const { tag, author } = req.query;
  let result = posts;

  if (tag) {
    result = result.filter((item) =>
      item.tags.map((t) => t.toLowerCase()).includes(String(tag).toLowerCase())
    );
  }

  if (author) {
    result = result.filter(
      (item) => item.author.toLowerCase() === String(author).toLowerCase()
    );
  }

  res.status(200).json(result);
});

router.get("/api/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((item) => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(200).json(post);
});

router.post("/api/posts", (req, res) => {
  const { title, content, author, destination, tags } = req.body || {};

  if (!title || !content || !author || !destination) {
    return res.status(400).json({
      message: "Title, content, author and destination are required",
    });
  }

  if (tags !== undefined && !Array.isArray(tags)) {
    return res.status(400).json({ message: "Tags must be an array" });
  }

  const newPost = {
    id: nextId++,
    title: title,
    content: content,
    author: author,
    destination: destination,
    tags: tags || [],
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

router.put("/api/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  const { title, content, author, destination, tags } = req.body || {};

  if (tags !== undefined && !Array.isArray(tags)) {
    return res.status(400).json({ message: "Tags must be an array" });
  }

  const existingPost = posts[index];
  const updatedPost = {
    id: id,
    title: title !== undefined ? title : existingPost.title,
    content: content !== undefined ? content : existingPost.content,
    author: author !== undefined ? author : existingPost.author,
    destination: destination !== undefined ? destination : existingPost.destination,
    tags: tags !== undefined ? tags : existingPost.tags,
  };

  posts.splice(index, 1, updatedPost);
  res.status(200).json(updatedPost);
});

router.delete("/api/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  const deletedPost = posts.splice(index, 1);
  res.status(200).json(deletedPost[0]);
});

module.exports = router;
