export const getUser = (loginToFind) =>
	fetch(`http://localhost:3000/users?login=${loginToFind}`)
		.then((response) => response.json())
		.then((user) => user[0]);
