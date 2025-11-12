import React from 'react';
import './App.css';
import { Routes, Route, Link, Navigate, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import Countries from './pages/Countries';
import CountryProfile from './pages/CountryProfile';
import Info from './pages/Info';
import Food from './pages/Food';
import NotFound from './pages/NotFound';

function Layout() {
	return (
		<div className="App">
			<header className="App-header">
				<h1>Путівник по країнах</h1>
				<nav>
					<Link to="/">Головна</Link> | <Link to="/countries">Країни</Link>
				</nav>
			</header>
			<main>
				<Outlet />
			</main>
		</div>
	);
}

function App() {
	return (
		<Routes>
			<Route path="/" element={<Layout />}>
				<Route index element={<Home />} />
				<Route path="countries" element={<Countries />} />

				<Route path="countries/:id" element={<CountryProfile />}>
					<Route path="info" element={<Info />} />
					<Route path="food" element={<Food />} />
				</Route>

				<Route path="all-countries" element={<Navigate to="/countries" replace />} />
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	);
}

export default App;
