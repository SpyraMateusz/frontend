import { useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ForecastStrip } from '../components/ForecastStrip'
import { LoadingOverlay } from '../components/LoadingOverlay'
import { MetricGrid } from '../components/MetricGrid'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleFavorite } from '../store/favoritesSlice'
import { fetchWeatherById } from '../store/weatherSlice'
import { directionLabel, formatTemp, formatWind, unitSymbol } from '../utils/units'

export const CityDetail = () => {
	const { id } = useParams()
	const cityId = id ? Number(id) : undefined
	const dispatch = useAppDispatch()
	const navigate = useNavigate()
	const unit = useAppSelector((s) => s.settings.unit)
	const weather = useAppSelector((s) => (cityId ? s.weather.entities[cityId] : undefined))
	const isFavorite = useAppSelector((s) => (cityId ? s.favorites.ids.includes(cityId) : false))
	const fetching = useAppSelector((s) => (id ? s.weather.fetching[id] : 'idle'))

	useEffect(() => {
		if (cityId && !weather) {
			dispatch(fetchWeatherById(cityId))
		}
	}, [cityId, weather, dispatch])

	const today = weather?.forecast?.[0]

	const metrics = useMemo(() => {
		if (!weather) return []
		return [
			{
				label: 'Feels Like',
				value: formatTemp(weather.current.feelsLikeC, unit)
			},
			{
				label: 'Wind Speed',
				value: formatWind(weather.current.windSpeedMs, unit),
				sub: directionLabel(weather.current.windDeg)
			},
			{
				label: 'Cloud Cover',
				value: `${weather.current.clouds}%`
			},
			{
				label: 'Humidity',
				value: `${weather.current.humidity}%`
			},
			{
				label: 'Pressure',
				value: `${weather.current.pressure} hPa`
			},
			{
				label: 'Current Precip.',
				value: `${weather.current.precipitationMm.toFixed(1)} mm`,
				sub: weather.current.precipitationType
			},
			{
				label: 'Rain Chance (Today)',
				value: `${Math.round((today?.popAvg ?? 0) * 100)}%`,
				sub: today?.precipitationType ?? 'none'
			}
		]
	}, [today, unit, weather])

	if (!cityId) {
		return <p className='text-soft text-center py-12'>No city ID provided.</p>
	}

	if (!weather && fetching === 'loading') {
		return <LoadingOverlay label='Fetching forecast data...' />
	}

	if (!weather) {
		return (
			<div className='text-center py-16 space-y-4'>
				<div className='text-6xl mb-4'>🌧️</div>
				<p className='text-xl text-soft font-medium'>No weather data available</p>
				<button
					onClick={() => navigate('/')}
					className='mt-4 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-black uppercase text-xs tracking-widest rounded-xl shadow-glow hover:opacity-90 transition-opacity'
				>
					← Back to List
				</button>
			</div>
		)
	}

	const iconUrl = `https://openweathermap.org/img/wn/${weather.current.icon}@2x.png`

	return (
		<div className='space-y-10'>
			{/* Main Hero Card */}
			<div className='relative overflow-hidden rounded-3xl border-2 border-white/20 shadow-card backdrop-blur-xl'>
				<div className='absolute inset-0 bg-gradient-to-tr from-primary/30 via-accent/10 to-transparent' />
				<div className='absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl' />
				<div className='absolute bottom-0 right-0 w-72 h-72 bg-accent/15 rounded-full blur-2xl' />

				<div className='relative z-10 p-10 lg:p-12'>
					<div className='grid gap-8 lg:grid-cols-2 lg:gap-12 items-center'>
						<div className='space-y-6'>
							<div>
								<span className='inline-flex items-center gap-2 px-4 py-1.5 text-[10px] font-black uppercase bg-gradient-to-r from-accent to-primary text-white rounded-full shadow-lg mb-4'>
									🌍 {weather.city.country}
								</span>
								<h2 className='text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-soft via-info to-primary'>
									{weather.city.name}
								</h2>
								<p className='text-xl text-gray-400 capitalize mt-3 font-semibold'>
									{weather.current.description}
								</p>
							</div>

							<div className='flex items-baseline gap-3'>
								<p className='text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-soft via-info to-primary drop-shadow-2xl'>
									{formatTemp(weather.current.tempC, unit)}
								</p>
								<div className='w-24 h-24 rounded-2xl bg-gradient-to-tr from-primary/30 via-accent/20 to-transparent flex items-center justify-center backdrop-blur-sm border-2 border-white/20 shadow-inner'>
									<img
										src={iconUrl}
										alt={weather.current.description}
										className='h-16 w-16 drop-shadow-2xl'
									/>
								</div>
							</div>

							<p className='text-gray-500 text-sm font-bold'>
								Unit System: <span className='text-info font-black'>{unitSymbol(unit)}</span>
							</p>
						</div>

						<div className='space-y-4'>
							<button
								onClick={() => dispatch(toggleFavorite(weather.city.id))}
								className={`w-full py-4 font-black uppercase text-sm tracking-widest rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 border-2 ${
									isFavorite
										? 'bg-gradient-to-r from-accent to-primary text-white shadow-glow border-white/30 scale-105'
										: 'bg-deep/50 text-soft hover:bg-white/10 border-white/20 hover:border-accent/50'
								}`}
							>
								{isFavorite ? '♥ Bookmarked' : '♡ Add Bookmark'}
							</button>
							<button
								onClick={() => navigate('/')}
								className='w-full py-4 bg-gradient-to-br from-deep to-dark/80 text-soft font-black uppercase text-sm tracking-widest rounded-2xl border-2 border-white/20 hover:bg-white/5 hover:border-white/30 transition-all duration-300'
							>
								← Back to Dashboard
							</button>
						</div>
					</div>
				</div>
			</div>

			{/* Metrics Section */}
			<section>
				<div className='flex items-center gap-3 mb-6'>
					<div className='h-1 w-12 bg-gradient-to-r from-primary to-accent rounded-full' />
					<h3 className='text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-soft to-info uppercase tracking-tight'>
						Live Metrics
					</h3>
				</div>
				<MetricGrid items={metrics} />
			</section>

			{/* Forecast Section */}
			<section className='bg-gradient-to-br from-deep/90 via-dark/80 to-deep/70 p-8 lg:p-10 rounded-3xl border-2 border-white/10 shadow-card backdrop-blur-lg'>
				<div className='mb-8'>
					<div className='flex items-center gap-3 mb-2'>
						<div className='h-1 w-12 bg-gradient-to-r from-accent to-primary rounded-full' />
						<h3 className='text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-soft to-info uppercase tracking-tight'>
							5-Day Outlook
						</h3>
					</div>
					<p className='text-sm text-gray-500 font-semibold ml-16'>
						Extended weather forecast for upcoming days
					</p>
				</div>
				<ForecastStrip days={weather.forecast} unit={unit} />
			</section>
		</div>
	)
}
