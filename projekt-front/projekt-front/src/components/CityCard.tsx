import type { CityWeather, TemperatureUnit } from '../types/weather'
import { directionLabel, formatTemp, formatWind } from '../utils/units'

type Props = {
	data: CityWeather
	unit: TemperatureUnit
	isFavorite: boolean
	onToggleFavorite: () => void
	onOpen: () => void
}

export const CityCard = ({ data, unit, isFavorite, onToggleFavorite, onOpen }: Props) => {
	const iconUrl = `https://openweathermap.org/img/wn/${data.current.icon}@2x.png`

	return (
		<div className='group relative overflow-hidden bg-gradient-to-bl from-deep/90 via-dark to-deep/70 p-7 shadow-card backdrop-blur-md border-2 border-white/10 rounded-2xl hover:border-accent/50 hover:shadow-glow transition-all duration-500 hover:-translate-y-1'>
			<div className='absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-2xl' />
			<div className='absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/10 to-transparent rounded-full blur-xl' />

			<div className='relative z-10 flex items-start justify-between gap-3'>
				<div className='space-y-1'>
					<h3 className='text-3xl font-black tracking-tighter text-soft drop-shadow-lg'>
						{data.city.name}
					</h3>
					<span className='inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-black uppercase bg-gradient-to-r from-primary to-accent text-white rounded-full shadow-sm'>
						{data.city.country}
					</span>
				</div>
				<button
					onClick={onToggleFavorite}
					className={`w-11 h-11 flex items-center justify-center rounded-full text-xl transition-all duration-300 border-2 ${
						isFavorite
							? 'bg-gradient-to-tr from-accent to-primary text-white border-transparent shadow-glow scale-110'
							: 'bg-deep/50 text-gray-500 border-white/20 hover:bg-white/10 hover:text-accent hover:border-accent/50 hover:scale-105'
					}`}
				>
					{isFavorite ? '♥' : '♡'}
				</button>
			</div>

			<div className='relative z-10 mt-6 flex items-end justify-between'>
				<div>
					<div className='text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-soft via-info to-primary drop-shadow-2xl'>
						{formatTemp(data.current.tempC, unit)}
					</div>
					<p className='mt-1 text-sm text-gray-400 capitalize font-semibold tracking-wide'>
						{data.current.description}
					</p>
				</div>
				<div className='w-24 h-24 rounded-3xl bg-gradient-to-tr from-primary/30 via-accent/20 to-transparent flex items-center justify-center backdrop-blur-sm border border-white/10 shadow-inner'>
					<img src={iconUrl} alt={data.current.description} className='h-16 w-16 drop-shadow-2xl' />
				</div>
			</div>

			<div className='relative z-10 mt-6 grid grid-cols-3 gap-3'>
				<div className='bg-gradient-to-br from-white/5 to-white/[0.02] px-2 py-3 rounded-xl text-center border border-white/10 backdrop-blur-sm'>
					<p className='text-[9px] text-gray-500 font-bold uppercase tracking-wider mb-1'>Wind</p>
					<p className='text-soft font-black text-sm'>
						{formatWind(data.current.windSpeedMs, unit)}
					</p>
					<p className='text-[10px] text-info font-semibold'>
						{directionLabel(data.current.windDeg)}
					</p>
				</div>
				<div className='bg-gradient-to-br from-white/5 to-white/[0.02] px-2 py-3 rounded-xl text-center border border-white/10 backdrop-blur-sm'>
					<p className='text-[9px] text-gray-500 font-bold uppercase tracking-wider mb-1'>Clouds</p>
					<p className='text-soft font-black text-sm'>{data.current.clouds}%</p>
				</div>
				<div className='bg-gradient-to-br from-white/5 to-white/[0.02] px-2 py-3 rounded-xl text-center border border-white/10 backdrop-blur-sm'>
					<p className='text-[9px] text-gray-500 font-bold uppercase tracking-wider mb-1'>
						Humidity
					</p>
					<p className='text-soft font-black text-sm'>{data.current.humidity}%</p>
				</div>
			</div>

			<button
				onClick={onOpen}
				className='relative z-10 mt-6 w-full py-3.5 bg-gradient-to-r from-primary via-accent to-primary text-white font-black text-sm uppercase tracking-widest rounded-xl shadow-glow hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 border border-white/20'
			>
				View Full Details →
			</button>
		</div>
	)
}
