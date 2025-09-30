async function getUsers() {
	try {
		const response = await fetch("http://localhost:3000/users ");
		const users = await response.json();
		return users;
	} catch (error) {
		console.log(`Fetch error: ${error.message}`);
	}
}

async function getUserById(id) {
	try {
		const response = await fetch(`http://localhost:3000/users/${id}`);
		const user = await response.json();
		return user;
	} catch (error) {
		console.log(`Fetch error: ${error.message}`);
	}
}

async function saveUser(name, email, password) {
	try {
		const response = await fetch(`http://localhost:3000/users`, {
			method: "POST",
			body: JSON.stringify({ name, email, password }),
			headers: { "Content-type": "application/json; charset=UTF-8" },
		});
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(`Fetch error: ${error.message}`);
	}
}

async function updateUser(id, name, email, password) {
	try {
		const response = await fetch(`http://localhost:3000/users/${id}`, {
			method: "PUT",
			body: JSON.stringify({ name, email, password }),
			headers: { "Content-type": "application/json; charset=UTF-8" },
		});
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(`Fetch error: ${error.message}`);
	}
}

async function deleteUser(id) {
	try {
		const response = await fetch(`http://localhost:3000/users/${id}`, {
			method: "DELETE",
		});
		if (!response.ok) {
			throw new Error("Hiba történt a kérés során");
		}
		const deleted = response.json();
		return deleted;
	} catch (error) {
		console.log(`Fetch error: ${error.message}`);
	}
}

const users = await getUsers();
console.log(users);
const user = await getUserById(2);
console.log(user);
const newUser = await saveUser("Joe", "joe@gmail.com", "joe");
console.log(newUser);
const updatedUser = await updateUser(1, "Anna", "anna@gmail.com", "anna");
console.log(updatedUser);
const deletedUser = await deleteUser(4)
console.log(deletedUser)