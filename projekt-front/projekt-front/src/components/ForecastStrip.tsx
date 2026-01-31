import type { ForecastDay, TemperatureUnit } from '../types/weather'
import { formatTemp } from '../utils/units'

const formatDate = (iso: string) => {
	const date = new Date(iso)
	return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

type Props = {
	days: ForecastDay[]
	unit: TemperatureUnit
}

export const ForecastStrip = ({ days, unit }: Props) => (
	<div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5'>
		{days.map((day, index) => (
			<div
				key={day.date}
				className={`group relative overflow-hidden bg-gradient-to-tl from-deep/90 via-dark/80 to-deep/70 p-6 rounded-3xl border-2 transition-all duration-500 shadow-card hover:-translate-y-2 ${
					index === 0
						? 'border-accent/60 shadow-glow scale-105'
						: 'border-white/10 hover:border-primary/40 hover:shadow-glow'
				}`}
			>
				<div className='absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-2xl' />
				{index === 0 && (
					<span className='absolute top-3 right-3 text-[9px] font-black uppercase text-white bg-gradient-to-r from-accent to-primary px-3 py-1 rounded-full shadow-lg tracking-widest'>
						Today
					</span>
				)}
				<div className='relative z-10'>
					<p className='text-xs font-black uppercase text-gray-500 tracking-wider mb-3'>
						{formatDate(day.date)}
					</p>
					<div className='flex justify-center my-4'>
						<div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/20 backdrop-blur-sm'>
							<img
								src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
								alt={day.description}
								className='h-14 w-14 drop-shadow-xl'
							/>
						</div>
					</div>
					<p className='text-xs text-gray-400 capitalize text-center mb-4 font-semibold'>
						{day.description}
					</p>
					<div className='flex items-baseline justify-center gap-2 mb-5'>
						<span className='text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent'>
							{formatTemp(day.maxTempC, unit)}
						</span>
						<span className='text-xl text-gray-600 font-bold'>/</span>
						<span className='text-xl text-gray-500 font-bold'>
							{formatTemp(day.minTempC, unit)}
						</span>
					</div>
					<div className='space-y-2 pt-4 border-t-2 border-white/10'>
						<div className='flex justify-between items-center'>
							<span className='text-[10px] text-gray-600 font-black uppercase tracking-wider'>
								Precip.
							</span>
							<span className='text-xs text-info font-black'>
								{day.precipitationMm.toFixed(1)} mm
							</span>
						</div>
						<div className='flex justify-between items-center'>
							<span className='text-[10px] text-gray-600 font-black uppercase tracking-wider'>
								Chance
							</span>
							<span className='text-xs text-soft font-black'>{Math.round(day.popAvg * 100)}%</span>
						</div>
					</div>
				</div>
			</div>
		))}
	</div>
)
