import { transformPost } from '../transformers';
import { ERROR } from '../../constants';

export const getPost = (postId) =>
	fetch(`http://localhost:3000/posts/${postId}`)
		.then((res) => {
			if (res.ok) {
				return res;
			}

			const error =
				res.status === 404 ? ERROR.POST_NOT_EXIST : ERROR.SOMETHING_ERROR;

			return Promise.reject(error);
		})
		.then((response) => response.json())
		.then((loadedPost) => loadedPost && transformPost(loadedPost));
