import PropTypes from 'prop-types';
import { Button } from '../../../../components';
import styled from 'styled-components';

const PaginationContainer = ({ className, page, lastPage, setPage }) => {
	return (
		<div className={className}>
			<Button onClick={() => setPage(1)}>В начало</Button>
			<Button disabled={page === 1} onClick={() => setPage(page - 1)}>
				Предыдущая
			</Button>
			<div className="current-page">Страница: {page}</div>
			<Button disabled={page === lastPage} onClick={() => setPage(page + 1)}>
				Следующая
			</Button>
			<Button onClick={() => setPage(lastPage)}>В конец</Button>
		</div>
	);
};

export const Pagination = styled(PaginationContainer)`
	display: flex;
	padding: 0 35px;
	position: absolute;
	bottom: 150px;
	left: 0;
	width: 100%;

	& button {
		margin: 0 5px;
		font-size: 18px;
		font-weight: 500;
	}

	& .current-page {
		width: 100%;
		height: 32px;
		margin: 0 5px;
		line-height: 29px;
		text-align: center;
		font-size: 18px;
		font-weight: 500;
		border: 1px solid #000;
	}
`;

Pagination.propTypes = {
	page: PropTypes.number.isRequired,
	lastPage: PropTypes.number.isRequired,
	setPage: PropTypes.func.isRequired,
};
