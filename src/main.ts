import express from "express";

const app = express();
const port = 3000;

// Test default route for connection
app.get("/", (req, res) => {
	res.json({ Message: "App running." });
});
app.listen(port, () => {
	console.log(`App listening on port:${port}`);
});

// Interfaces
interface User {
	id: number;
	name: string;
	username: string;
	email: string;
}

interface Post {
	userId: number;
	id: number;
	title: string;
	body: string;
}
// Base Url: https://jsonplaceholder.typicode.com

// Get user information
async function getUserInfo(id?: number): Promise<User | User[]> {
	const url = id
		? `https://jsonplaceholder.typicode.com/users/${id}`
		: `https://jsonplaceholder.typicode.com/users`;

	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Couldn't fetch user id: ${id}`);
	}
	const data = await response.json();
	return data;
}

// Test response
// getUserInfo(1).then((user) => {
// 	console.log(user.email);
// });

// Get posts from user
async function getUserPosts(user: number): Promise<Post[]> {
	const response = await fetch(
		`https://jsonplaceholder.typicode.com/users/${user}/posts`,
	);
	if (!response.ok) {
		throw new Error(`Couldn't fetch posts for user id: ${user}`);
	}
	const data = await response.json();

	return data;
}

// Test response
// getUserPosts(1).then((post) => {
// 	console.log(post);
// });

// Routes
app.get("/users", async (req, res) => {
	const response = await getUserInfo();

	res.json(response);
});

app.get("/users/search", async (req, res) => {
	const query = String(req.query.q).toLowerCase();
	const users = (await getUserInfo()) as User[];
	const filtered = users.filter((u) => u.name.toLowerCase().includes(query));
	res.json(filtered);
});

app.get("/users/:id", async (req, res) => {
	const id = Number(req.params.id);
	const response = await getUserInfo(id);

	res.json(response);
});

app.get("/users/:id/posts/:postid", async (req, res) => {
	const id = Number(req.params.id);
	const postId = Number(req.params.postid);
	const posts = await getUserPosts(id);
	const response = posts.find((post) => post.id === postId);

	if (!response) {
		res.status(404).json({ error: "Post not found." });
	}

	res.json(response);
});
