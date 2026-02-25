import React from 'react';
import { fireAuth } from './firebase/firebase';

import Auth from './routes/auth/Auth';
import Home from './routes/home/Home';

import { useUserData } from './global-data/useUserData';

import './App.css';
import './components/form-elements/form-elements.css';

function App() {
	//const isLoggedIn = true;
	const isLoggedIn = useUserData((data) => data.isLoggedIn);
	//const isLoggedIn = fireAuth.currentUser ? true : false;

	return (
		<div id="container">
			<div id="inner-container">
				{isLoggedIn ? (
					<Home />
				) : (
					<Auth />
				)}
			</div>
		</div>
	);
}

export default App;
