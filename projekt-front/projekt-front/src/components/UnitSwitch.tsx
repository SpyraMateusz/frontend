import { useMemo } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setUnit } from '../store/settingsSlice'
import type { TemperatureUnit } from '../types/weather'

const options: { label: string; value: TemperatureUnit }[] = [
	{ label: '°C', value: 'metric' },
	{ label: '°F', value: 'imperial' },
	{ label: 'K', value: 'standard' }
]

export const UnitSwitch = () => {
	const unit = useAppSelector((s) => s.settings.unit)
	const dispatch = useAppDispatch()

	const activeClasses = useMemo(
		() => 'bg-gradient-to-r from-primary to-accent text-white shadow-glow border-white/30',
		[]
	)

	return (
		<div className='inline-flex items-center gap-2 bg-gradient-to-r from-deep to-dark/80 p-2 rounded-full border-2 border-white/20 backdrop-blur-lg shadow-card'>
			{options.map((opt) => (
				<button
					key={opt.value}
					onClick={() => dispatch(setUnit(opt.value))}
					className={`w-12 h-12 font-black text-sm transition-all duration-300 rounded-full border-2 ${
						unit === opt.value
							? activeClasses
							: 'text-gray-500 border-transparent hover:text-soft hover:bg-white/10 hover:border-white/20'
					}`}
				>
					{opt.label}
				</button>
			))}
		</div>
	)
}
