export const getSlicedString = (str) => {
	if (str.length > 33) {
		return str.slice(0, 32) + '...';
	} else {
		return str;
	}
};
