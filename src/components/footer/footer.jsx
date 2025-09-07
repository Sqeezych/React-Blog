import styled from 'styled-components';

const FooterContainer = ({ className }) => (
	<footer className={className}>Футер из папки</footer>
);

export const Footer = styled(FooterContainer)`
	height: 120px;
`;
