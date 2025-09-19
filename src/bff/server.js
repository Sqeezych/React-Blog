import { authorize, register, logout, fetchRoles } from './operations';

export const server = {
	authorize,
	logout,
	register,
	fetchRoles,
};
