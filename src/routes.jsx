import App from './components/App/App';
import Session from './components/Session/Session';
import { jwtDecode } from 'jwt-decode';
import { redirect } from 'react-router';

function legalToken() {
	const token = localStorage.getItem('authToken');
	if (!token || token === 'undefined') {
		return false;
	}
	const decoded = jwtDecode(token);
	return decoded.exp * 1000 < Date.now() ? false : true;
}
function mainLoader() {
	if (!legalToken()) {
		throw redirect('/login');
	}
}
const routes = [
	{
		path: '/',
		loader: mainLoader,
		element: <App />,
	},
	{
		path: '/login',
		element: <Session />,
	},
];
export default routes;
