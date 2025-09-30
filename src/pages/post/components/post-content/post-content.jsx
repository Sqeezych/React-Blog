import { H2, Icon } from '../../../../components';
import styled from 'styled-components';

const PostContentContainer = ({
	className,
	post: { title, content, imageUrl, publishedAt },
}) => {
	return (
		<div className={className}>
			<img src={imageUrl || null} alt={title} width="280" height="150" />
			<H2>{title}</H2>
			<div className="special-panel">
				<div className="published-at">
					<Icon id="fa-calendar-o" margin="0 5px 0 0" size="16px" />
					{publishedAt}
				</div>
				<div className="buttons">
					<Icon id="fa-pencil-square-o" margin="1px 10px 0 0" size="16px" />
					<Icon id="fa-trash-o" margin="0 20px 2px 0" size="16px" />
				</div>
			</div>
			<div className="post-text">{content}</div>
		</div>
	);
};

export const PostContent = styled(PostContentContainer)`
	& img {
		float: left;
		margin: 0 20px 10px 0;
	}

	& .special-panel {
		display: flex;
		justify-content: space-between;
		margin: -20px 0 20px;
	}

	& .published-at {
		display: flex;
		align-items: center;
		font-size: 13px;
	}

	& .buttons {
		display: flex;
		// justify-content: space-between;
		align-items: center;
	}

	& .post-text {
		font-size: 13px;
	}
`;
