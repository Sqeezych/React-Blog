import styled from 'styled-components';

const DiscriptionContainer = ({ className }) => (
	<div className={className}>
		Веб-технологии
		<br />
		Написание кода
		<br />
		Разбор ошибок
	</div>
);

export const Discription = styled(DiscriptionContainer)`
	font-style: italic;
	display: flex;
	align-items: center;
`;
