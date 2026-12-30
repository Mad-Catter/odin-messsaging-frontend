import Login from './Login/Login';
import CreateAccount from './CreateAccount/CreateAccount';
import style from './Session.module.css';
import { useState, useEffect } from 'react';
export default function Session() {
	const [login, setLogin] = useState(true);
	const [transitionTo, setTransitionTo] = useState(null);
	useEffect(() => {
		let timer;
		if (transitionTo) {
			timer = setTimeout(() => {
				setLogin((prev) => !prev);
			}, 300);
		}

		// Cleanup function cancels the timer if the component unmounts early
		return () => clearTimeout(timer);
	}, [transitionTo]);
	return (
		<>
			<div className={style.sessionBody}>
				{/* When transitionTo is null we want login to just be there with no animation as that is when the page is open.
				However we always want CreateAccount to be animated. */}
				{login ? (
					<Login setTransitionTo={setTransitionTo} transitionTo={transitionTo} />
				) : (
					<CreateAccount setTransitionTo={setTransitionTo} transitionTo={transitionTo} />
				)}
			</div>
		</>
	);
}
