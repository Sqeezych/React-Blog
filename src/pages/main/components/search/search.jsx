import PropTypes from 'prop-types';
import { Input, Icon } from '../../../../components';
import styled from 'styled-components';

const SearchContainer = ({ className, searchPhrase, onChange }) => {
	return (
		<div className={className}>
			<Input
				value={searchPhrase}
				placeholder="Поиск по заголовку"
				onChange={onChange}
			/>
			<Icon inactive="true" id="fa-search" size="20px" />
		</div>
	);
};

export const Search = styled(SearchContainer)`
	display: flex;
	position: relative;
	margin: 10px auto 10px;
	height: 40px;
	width: 400px;

	& > div {
		position: absolute;
		top: 9px;
		right: 12px;
	}

	& input {
		padding: 5px 40px 5px 10px;
	}
`;

Search.propTypes = {
	searchPhrase: PropTypes.string.isRequired,
	onChange: PropTypes.func.isRequired,
};
