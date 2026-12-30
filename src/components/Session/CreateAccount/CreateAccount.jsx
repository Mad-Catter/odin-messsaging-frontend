import { useState } from 'react';
import { useNavigate } from 'react-router';
import style from './CreateAccount.module.css';
export default function CreateAccount({ setTransitionTo, transitionTo }) {
	const [error, setError] = useState({});
	const navigate = useNavigate();
	async function submit(formData) {
		const url = import.meta.env.VITE_API + '/profile';
		const payload = Object.fromEntries(formData);
		try {
			const response = await fetch(url, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(payload),
			});
			if (!response.ok) {
				const body = await response.json().catch(() => null);
				const message = body?.message || body?.error || response.statusText;
				const err = new Error(message);
				err.status = response.status;
				err.details = body;
				throw err;
			}
			const json = await response.json();
			localStorage.setItem('authToken', json.token);
			localStorage.setItem('user', JSON.stringify(json.user));
			navigate('/');
		} catch (error) {
			console.error(`Request failed (${error.status ?? 'network error'}):`, error.message);
			console.log(error);
			console.log(error.details.errors.errors);
			setError(error);
		}
	}
	return (
		<>
			<div
				className={`${style.CreateAccountContainer} ${transitionTo === 'CreateAccount' ? style.expandOpen : style.shrinkAway}`}
			>
				<form action={submit} className={style.error}>
					<legend>Create your account:</legend>
					{error.message && (
						<div className={style.errorDiv}>
							<h2>{error.message}</h2>
							<ul>
								{error.details.errors.errors.map((error) => {
									return <li key={error.msg}>{error.msg}</li>;
								})}
							</ul>
						</div>
					)}
					<label htmlFor="username">Username: *</label>
					<input type="text" name="username" id="username" required />
					<label htmlFor="password">Password: *</label>
					<input type="password" name="password" id="password" required />
					<label htmlFor="confirmPassword">Confirm Password: *</label>
					<input type="password" name="confirmPassword" id="confirmPassword" required />
					<button type="submit">Submit</button>
				</form>
				<button type="button" onClick={() => setTransitionTo('Login')}>
					Back to login
				</button>
			</div>
		</>
	);
}
