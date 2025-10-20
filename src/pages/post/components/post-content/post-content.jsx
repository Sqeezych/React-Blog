import { H2, Icon } from '../../../../components';
import { useNavigate } from 'react-router-dom';
import { SpecialPanel } from '../special-panel/special-panel.jsx';
import { PROP_TYPE } from '../../../../constants';
import styled from 'styled-components';

const PostContentContainer = ({
	className,
	post: { id, title, content, imageUrl, publishedAt },
}) => {
	const navigate = useNavigate();

	return (
		<div className={className}>
			<img src={imageUrl || null} alt={title} width="280" height="150" />
			<H2>{title}</H2>
			<SpecialPanel
				id={id}
				publishedAt={publishedAt}
				margin="-20px 0 20px"
				editButton={
					<Icon
						id="fa-pencil-square-o"
						margin="2px 0 0 0"
						size="16px"
						onClick={() => {
							navigate(`/post/${id}/edit`);
						}}
					/>
				}
			/>
			<div className="post-text">{content}</div>
		</div>
	);
};

export const PostContent = styled(PostContentContainer)`
	& img {
		float: left;
		margin: 0 20px 10px 0;
	}

	& .post-text {
		white-space: pre-line;
		font-size: 16px;
	}
`;

PostContent.propTypes = {
	post: PROP_TYPE.POST.isRequired,
};
