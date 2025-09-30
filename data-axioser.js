import axios from 'axios'

const apiClient = axios.create({
	baseURL: "http://localhost:3000",
	headers: {
		"Content-Type": "application/json",
	},
});

async function getUsers() {
  const response  = await apiClient.get(`/users`);
	return response.data;
}

async function getUserById(id) {
  const response  = await apiClient.get(`/users/${id}`);
	return response.data;
}

async function saveUser(name, email, password) {
  const response  = await apiClient.post(`/users`, {name, email, password});
	return response.data;
}

async function updateUser(id, name, email, password) {
  const response  = await apiClient.put(`/users/${id}`, {name, email, password});
	return response.data;
}

async function deleteUser(id) {
  const response  = await apiClient.delete(`/users/${id}`);
	return response.data;
}

const users = await getUsers();
console.log(users);
const user = await getUserById(2);
console.log(user);
const newUser = await saveUser("Jo", "jo@gmail.com", "jo");
console.log(newUser);
const updatedUser = await updateUser(5, "Ana", "ann@gmail.com", "ann");
console.log(updatedUser);
const deletedUser = await deleteUser(7)
console.log(deletedUser)