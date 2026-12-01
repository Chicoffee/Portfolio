import { Link } from 'react-router-dom'
import coffeeCup from '../assets/coffe-cup-white.png'

function NotFound() {
    return(
        <div className="min-h-dvh flex flex-col items-center justify-center gap-5 p-8 text-center bg-gray-950 text-white">
            <img src={coffeeCup} alt="Coffee icon" className="w-40 h-40 sm:w-52 sm:h-52 object-contain"/>
            <h1 className="text-4xl font-extrabold">404 Page not found</h1>
            <p className="max-w-md text-gray-400">The page you're looking for doesn't exist.</p>
            <Link to="/" className="rounded-lg bg-blue-800 hover:bg-blue-900 px-5 py-3 font-semibold transition-colors">Back to home</Link>
        </div>
    );
}

export default NotFound