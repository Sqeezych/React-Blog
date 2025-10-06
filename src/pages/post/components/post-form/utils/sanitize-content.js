export const sanitizeContent = (content) =>
	content
		.replaceAll('&nbsp;', '')
		.replaceAll('/ +/', ' ')
		.replaceAll('<div><br></div>', '\n')
		.replaceAll('<div>', '')
		.replaceAll('</div>', '\n');
