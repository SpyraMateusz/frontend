import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { CityCard } from '../components/CityCard'
import { LoadingOverlay } from '../components/LoadingOverlay'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleFavorite } from '../store/favoritesSlice'
import { fetchWeatherById } from '../store/weatherSlice'

export const Favorites = () => {
	const favorites = useAppSelector((s) => s.favorites.ids)
	const weather = useAppSelector((s) => s.weather.entities)
	const unit = useAppSelector((s) => s.settings.unit)
	const dispatch = useAppDispatch()
	const navigate = useNavigate()

	useEffect(() => {
		favorites.forEach((id) => {
			if (!weather[id]) {
				dispatch(fetchWeatherById(id))
			}
		})
	}, [dispatch, favorites])

	const favoriteCards = useMemo(
		() => favorites.map((id) => weather[id]).filter(Boolean),
		[favorites, weather]
	)

	if (favorites.length === 0) {
		return (
			<div className='flex flex-col items-center justify-center py-24 text-center'>
				<div className='w-32 h-32 rounded-full bg-gradient-to-tr from-primary/30 via-accent/20 to-primary/30 flex items-center justify-center mb-8 border-2 border-white/20 backdrop-blur-sm'>
					<span className='text-6xl'>♡</span>
				</div>
				<h2 className='text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-soft to-info mb-3'>
					No Bookmarks Yet
				</h2>
				<p className='text-gray-400 max-w-md mb-8 font-medium'>
					Start adding locations to your bookmarks by clicking the heart icon on any city card for
					quick access.
				</p>
				<button
					onClick={() => navigate('/')}
					className='px-10 py-4 bg-gradient-to-r from-primary via-accent to-primary text-white font-black uppercase text-xs tracking-widest rounded-2xl shadow-glow hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-white/20'
				>
					Explore Locations
				</button>
			</div>
		)
	}

	return (
		<div className='space-y-10'>
			{/* Header */}
			<div className='relative overflow-hidden bg-gradient-to-tr from-primary/20 via-accent/10 to-transparent p-10 rounded-3xl border-2 border-white/20 backdrop-blur-xl shadow-card'>
				<div className='absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl' />
				<div className='absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-2xl' />
				<div className='relative z-10 flex items-center gap-5'>
					<div className='w-16 h-16 rounded-2xl bg-gradient-to-tr from-accent via-primary to-accent flex items-center justify-center text-3xl shadow-glow border-2 border-white/30'>
						♥
					</div>
					<div>
						<h2 className='text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-soft via-info to-primary'>
							Bookmarked Locations
						</h2>
						<p className='text-gray-400 mt-1 font-semibold'>
							You have <span className='text-accent font-black'>{favorites.length}</span>{' '}
							{favorites.length === 1 ? 'saved location' : 'saved locations'}
						</p>
					</div>
				</div>
			</div>

			{favoriteCards.length === 0 ? (
				<LoadingOverlay label='Loading bookmarked locations...' />
			) : (
				<div>
					<div className='flex items-center gap-3 mb-6'>
						<div className='h-1 flex-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent rounded-full' />
						<h3 className='text-xs font-black uppercase tracking-widest text-gray-500'>
							Your Collection
						</h3>
						<div className='h-1 flex-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent rounded-full' />
					</div>
					<div className='grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3'>
						{favoriteCards.map((city) => (
							<CityCard
								key={city!.city.id}
								data={city!}
								unit={unit}
								isFavorite
								onToggleFavorite={() => dispatch(toggleFavorite(city!.city.id))}
								onOpen={() => navigate(`/city/${city!.city.id}`)}
							/>
						))}
					</div>
				</div>
			)}
		</div>
	)
}
