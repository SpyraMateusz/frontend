import { useCallback, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { SearchBar } from '../components/SearchBar'
import { CityCard } from '../components/CityCard'
import { LoadingOverlay } from '../components/LoadingOverlay'
import { defaultCities } from '../constants/cities'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleFavorite } from '../store/favoritesSlice'
import { fetchWeather } from '../store/weatherSlice'

export const Home = () => {
	const dispatch = useAppDispatch()
	const navigate = useNavigate()
	const unit = useAppSelector((s) => s.settings.unit)
	const favorites = useAppSelector((s) => s.favorites.ids)
	const weatherEntities = useAppSelector((s) => s.weather.entities)
	const fetching = useAppSelector((s) => s.weather.fetching)
	const errors = useAppSelector((s) => s.weather.errors)

	useEffect(() => {
		defaultCities.forEach((city) => {
			const key = city.toLowerCase()
			if (!fetching[key] || fetching[key] === 'idle' || fetching[key] === 'failed') {
				dispatch(fetchWeather(city))
			}
		})
	}, [dispatch])

	const handleSearch = useCallback(
		(query: string) => {
			dispatch(fetchWeather(query))
		},
		[dispatch]
	)

	const cards = useMemo(() => Object.values(weatherEntities), [weatherEntities])

	const hasDefaultsLoaded = defaultCities.every((city) =>
		cards.some((c) => c.city.name.toLowerCase() === city.toLowerCase())
	)

	const lastError = Object.values(errors).find(Boolean)

	return (
		<div className='space-y-10'>
			{/* Hero Search Section */}
			<div className='relative overflow-hidden bg-gradient-to-br from-deep/80 via-dark/90 to-deep/80 p-10 rounded-3xl border-2 border-white/10 shadow-card backdrop-blur-xl'>
				<div className='absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-full blur-3xl' />
				<div className='absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-info/10 to-transparent rounded-full blur-2xl' />
				<div className='relative z-10'>
					<div className='text-center space-y-4 mb-8'>
						<span className='inline-flex items-center gap-2 px-4 py-1.5 text-xs font-black uppercase bg-gradient-to-r from-primary to-accent text-white rounded-full shadow-glow'>
							<span>🌍</span> Global Weather Monitor
						</span>
						<h2 className='text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-soft via-info to-primary'>
							Real-Time Conditions
						</h2>
						<p className='text-gray-400 text-sm max-w-xl mx-auto font-medium'>
							Track live weather data from cities worldwide. Search any location or explore featured
							destinations below.
						</p>
					</div>
					<div className='max-w-2xl mx-auto'>
						<SearchBar
							onSearch={handleSearch}
							placeholder='Enter city name (e.g., Paris, New York, Tokyo)...'
						/>
					</div>
				</div>
				{lastError ? (
					<div className='relative z-10 mt-6 p-4 bg-red-500/20 border-2 border-red-400/50 rounded-2xl backdrop-blur-sm'>
						<p className='text-sm text-red-300 flex items-center gap-2 font-semibold'>
							<span>❌</span> Error loading weather data: {lastError}
						</p>
					</div>
				) : null}
			</div>

			{!hasDefaultsLoaded && cards.length === 0 ? (
				<LoadingOverlay label='Loading weather stations...' />
			) : null}

			{/* Cities Grid */}
			<div>
				<div className='flex items-center gap-3 mb-6'>
					<div className='h-1 flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full' />
					<h3 className='text-sm font-black uppercase tracking-widest text-gray-500'>
						Featured Locations
					</h3>
					<div className='h-1 flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full' />
				</div>
				<div className='grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3'>
					{cards.map((city) => (
						<CityCard
							key={city.city.id}
							data={city}
							unit={unit}
							isFavorite={favorites.includes(city.city.id)}
							onToggleFavorite={() => dispatch(toggleFavorite(city.city.id))}
							onOpen={() => navigate(`/city/${city.city.id}`)}
						/>
					))}
				</div>
			</div>
		</div>
	)
}
