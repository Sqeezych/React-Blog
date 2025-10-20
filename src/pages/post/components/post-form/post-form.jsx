import { useState, useRef, useLayoutEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Input, Icon } from '../../../../components';
import { SpecialPanel } from '../special-panel/special-panel.jsx';
import { sanitizeContent } from './utils/sanitize-content.js';
import { useServerRequest } from '../../../../hooks';
import { savePostAsync } from '../../../../actions';
import { PROP_TYPE } from '../../../../constants';
import styled from 'styled-components';

const PostFormContainer = ({
	className,
	post: { id, title, content, imageUrl, publishedAt },
}) => {
	const [imageUrlValue, setImageUrlValue] = useState(imageUrl);
	const [titleValue, setTitleValue] = useState(title);
	const contentRef = useRef(null);

	useLayoutEffect(() => {
		setImageUrlValue(imageUrl);
		setTitleValue(title);
	}, [title, imageUrl]);

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();

	const onSave = () => {
		const newContent = sanitizeContent(contentRef.current.innerHTML);

		dispatch(
			savePostAsync(requestServer, {
				id,
				imageUrl: imageUrlValue,
				title: titleValue,
				content: newContent,
			}),
		).then(({ id }) => navigate(`/post/${id}`));
	};

	const onImageUrlChange = ({ target }) => setImageUrlValue(target.value);
	const onTitleChange = ({ target }) => setTitleValue(target.value);

	return (
		<div className={className}>
			<Input
				placeholder="Изображение..."
				value={imageUrlValue}
				onChange={onImageUrlChange}
			/>
			<Input
				placeholder="Заголовок..."
				value={titleValue}
				onChange={onTitleChange}
			/>
			<SpecialPanel
				publishedAt={publishedAt}
				id={id}
				margin="10px 0 20px"
				editButton={
					<Icon
						id="fa-floppy-o"
						margin="0 0 0 0"
						size="18px"
						onClick={onSave}
					/>
				}
			/>
			<div
				ref={contentRef}
				contentEditable="true"
				suppressContentEditableWarning="true"
				className="post-text"
			>
				{content}
			</div>
		</div>
	);
};

export const PostForm = styled(PostFormContainer)`
	& img {
		float: left;
		margin: 0 20px 10px 0;
	}

	& .post-text {
		white-space: pre-line;
		font-size: 16px;
		min-height: 80px;
		border: 1px solid black;
		padding: 10px;
	}
`;

PostForm.propTypes = {
	post: PROP_TYPE.POST.isRequired,
};
