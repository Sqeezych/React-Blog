import { useEffect, useState } from 'react';
import { Logo } from '../header/components/logo/logo.jsx';
import styled from 'styled-components';

const FooterContainer = ({ className }) => {
	const [city, setCity] = useState('');
	const [temperature, setTemperature] = useState('');
	const [weather, setWeather] = useState('');

	useEffect(() => {
		fetch(
			'https://api.openweathermap.org/data/2.5/weather?q=Moscow&units=metric&lang=ru&appid=6e24d6462b323ab6c4087fe28573a423',
		)
			.then((responce) => responce.json())
			.then(({ main, name, weather }) => {
				setCity(name);
				setTemperature(Math.round(main.temp));
				setWeather(weather[0].description);
			});
	}, []);

	return (
		<footer className={className}>
			<Logo />
			{city}
			{temperature}
			{weather}
		</footer>
	);
};

export const Footer = styled(FooterContainer)`
	height: 120px;
	box-shadow: 0px 1px 14px #000;
`;
