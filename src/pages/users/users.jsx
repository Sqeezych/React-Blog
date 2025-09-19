import { useEffect, useState } from 'react';
import { H2 } from '../../components';
import { TableRow, UserRow } from './components';
import { useServerRequest } from '../../hooks';
import styled from 'styled-components';

const UsersContainer = ({ className }) => {
	const [roles, setRoles] = useState([]);
	const requestServer = useServerRequest();
	const users = [];

	useEffect(() => {
		requestServer('fetchRoles').then(({ rolesError, res }) => {
			if (rolesError) {
				return;
			}
			setRoles(res);
		});
	}, []);

	const errorMessage = rolesError || usersError;

	return (
		<div className={className}>
			{errorMessage ? (
				<>
					<H2>Ошибка</H2>
					<div>{errorMessage}</div>
				</>
			) : (
				<>
					<H2>Пользователи</H2>
					<div>
						<TableRow>
							<div className="login-column">Логин</div>
							<div className="registered-at-column">Дата регистрации</div>
							<div className="role-column">Роль</div>
						</TableRow>
						{users.map(({ id, login, registeredAt, roleId }) => (
							<UserRow
								key={id}
								login={login}
								registeredAt={registeredAt}
								roleId={roleId}
								roles={roles}
							/>
						))}
					</div>
				</>
			)}
		</div>
	);
};

export const Users = styled(UsersContainer)`
	display: flex;
	flex-direction: column;
	align-items: center;
	margin: 0 auto;
	width: 570px;
`;
