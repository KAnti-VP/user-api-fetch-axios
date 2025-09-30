import express from "express";
import * as db from "./data/db.js";
import bcrypt from "bcrypt";

const PORT = 3000;
const app = express();

app.use(express.json());

app.get("/users", (req, res) => {
	const users = db.getUsers();
	res.json(users);
});

app.get("/users/:id", (req, res) => {
	const user = db.getUserById(+req.params.id);
	if (!user) {
		return res.json({ message: "User not found" });
	}
	res.json(user);
});

app.post("/users", async (req, res) => {
	const { name, email, password } = req.body;
	if (!name || !email || !password) {
		return res.status(400).json({ message: "Missing some data" });
	}
	const salt = bcrypt.genSaltSync();
	const hashedPassword = bcrypt.hashSync(password, salt);
	const saved = db.saveUser(name, email, hashedPassword);
	const user = db.getUserById(saved.lastInsertRowid);
	res.status(201).json(user);
});

app.put("/users/:id", (req, res) => {
	const id = req.params.id;
	let user = db.getUserById(id);
	if (!user) {
		return res.json({ message: "User not found" });
	}
	const { name, email, password } = req.body;
	if (!name || !email || !password) {
		return res.status(400).json({ message: "Missing some data" });
	}
	const salt = bcrypt.genSaltSync();
	const hashedPassword = bcrypt.hashSync(password, salt);
	db.updateUser(id, name, email, hashedPassword);
	user = db.getUserById(id);
	res.json(user);
});

app.patch("/users/:id", (req, res) => {
	const id = req.params.id;
	let user = db.getUserById(id);
	if (!user) {
		return res.json({ message: "User not found" });
	}
	const {name, email, password} = req.body
	if (password) {
		const salt = bcrypt.genSaltSync();
		password = bcrypt.hashSync(req.body.password, salt);
	}
	db.updateUser(id, name || user.name, email || user.email, password || user.password);
	user = db.getUserById(id);
	res.json(user);
});

app.delete("/users/:id", (req, res) => {
	const id = req.params.id;
	let user = db.getUserById(id);
	if (!user) {
		return res.json({ message: "User not found" });
	}
	db.deleteUser(id)
	res.json({ message: "Delete successful" });
});

app.post('/login', (req, res) => {
	const user = db.getUserByEmail(req.body.email)
	if (!user) {
		return res.status(404).json({ message: "User not found" });
	}
	if (!bcrypt.compareSync(req.body.password, user.password)) {
		return res.status(400).json({message: 'Invalid credentials'})
	}
	res.status(200).json({message: 'Logged in user'})
})

app.listen(PORT, () => {
	console.log(`Server runs on port http://localhost:${PORT}/`);
});
