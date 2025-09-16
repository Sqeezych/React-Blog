import { useEffect, useState } from 'react';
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

	// Если погода не подгрузилась, пользователь видит, что она загружается
	const WeatherMessage = () => {
		return (
			<>
				{!city ? (
					<div>Погода загружается...</div>
				) : (
					<div>
						<div>
							{city},{' '}
							{new Date().toLocaleString('ru', {
								day: 'numeric',
								month: 'long',
							})}
						</div>
						<div>
							{temperature} градусов, {weather}
						</div>
					</div>
				)}
			</>
		);
	};

	return (
		<footer className={className}>
			<div>
				<div>Блог веб-разработчика</div>
				<div>web@developer.ru</div>
			</div>
			<WeatherMessage />
		</footer>
	);
};

export const Footer = styled(FooterContainer)`
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 120px;
	width: 1000px;
	padding: 20px 40px;
	font-weight: bold;
	background-color: #fff;
	box-shadow: 0px 2px 17px #000;
`;
