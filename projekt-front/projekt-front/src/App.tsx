import { Route, Routes } from 'react-router-dom'
import { TopBar } from './components/TopBar'
import { CityDetail } from './pages/CityDetail'
import { Favorites } from './pages/Favorites'
import { Home } from './pages/Home'

function App() {
	return (
		<div className='min-h-screen text-soft'>
			<div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20'>
				<TopBar />
				<main className='mt-6'>
					<Routes>
						<Route path='/' element={<Home />} />
						<Route path='/city/:id' element={<CityDetail />} />
						<Route path='/favorites' element={<Favorites />} />
					</Routes>
				</main>
				<footer className='mt-16 pt-8 border-t-2 border-white/5'>
					<p className='text-center text-xs text-gray-600 font-bold uppercase tracking-widest'>
						SkyWatch &copy; 2026 • Weather Intelligence Platform
					</p>
				</footer>
			</div>
		</div>
	)
}

export default App
