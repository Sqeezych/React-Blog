export const getUser = (loginToFind) =>
	fetch(`http://localhost:3000/users?login=${loginToFind}`)
		.then((response) => response.json())
		.then(
			([user]) =>
				user && {
					id: user.id,
					login: user.login,
					password: user.password,
					registeredAt: user.registered_at,
					roleId: user.role_id,
				},
		);
