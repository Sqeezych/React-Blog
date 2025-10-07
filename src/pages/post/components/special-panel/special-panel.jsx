import { Icon } from '../../../../components';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { openModal, removePostAsync, CLOSE_MODAL } from '../../../../actions';
import { useServerRequest } from '../../../../hooks';
import styled from 'styled-components';

const SpecialPanelContainer = ({
	className,
	id: postId,
	publishedAt,
	margin,
	editButton,
}) => {
	const requestServer = useServerRequest();
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const onPostRemove = (postId) => {
		dispatch(
			openModal({
				text: 'Удалить статью?',
				onConfirm: () => {
					dispatch(removePostAsync(requestServer, postId)).then(() => {
						navigate('/');
					});
					dispatch(CLOSE_MODAL);
				},
				onCancel: () => dispatch(CLOSE_MODAL),
			}),
		);
	};

	return (
		<div className={className}>
			<div className="published-at">
				{publishedAt && (
					<Icon
						id="fa-calendar-o"
						margin="0 5px 0 0"
						size="16px"
						inactive={true}
					/>
				)}
				{publishedAt}
			</div>
			<div className="buttons">
				{editButton}
				{publishedAt && (
					<Icon
						id="fa-trash-o"
						margin="2px 0 2px 10px"
						size="18px"
						onClick={() => onPostRemove(postId)}
					/>
				)}
			</div>
		</div>
	);
};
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
