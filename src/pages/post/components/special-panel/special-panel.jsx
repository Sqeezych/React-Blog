import { Icon } from '../../../../components';
import styled from 'styled-components';

const SpecialPanelContainer = ({ className, publishedAt, margin, editButton }) => (
	<div className={className}>
		<div className="published-at">
			<Icon id="fa-calendar-o" margin="0 5px 0 0" size="16px" />
			{publishedAt}
		</div>
		<div className="buttons">
			{editButton}
			<Icon id="fa-trash-o" margin="2px 20px 2px 0" size="16px" />
		</div>
	</div>
);

export const SpecialPanel = styled(SpecialPanelContainer)`
	display: flex;
	justify-content: space-between;
	margin: ${({ margin }) => margin};

	& .published-at {
		display: flex;
		align-items: center;
		font-size: 13px;
	}

	& .buttons {
		display: flex;
		align-items: center;
	}
`;
