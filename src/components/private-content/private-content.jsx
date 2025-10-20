import { useSelector } from 'react-redux';
import { selectUserRole } from '../../selectors';
import { ERROR } from '../../constants';
import { chechAccess } from '../../utils';
import { Error } from '../error/error.jsx';

export const PrivateContent = ({ children, serverError = null, access }) => {
	const userRole = useSelector(selectUserRole);
	const accessError = chechAccess(access, userRole) ? null : ERROR.ACCESS_DENIED;
	const error = serverError || accessError;

	return error ? <Error error={error} /> : children;
};
