import type { FormEvent } from 'react'
import { useState } from 'react'

type Props = {
	onSearch: (query: string) => void
	placeholder?: string
}

export const SearchBar = ({ onSearch, placeholder }: Props) => {
	const [value, setValue] = useState('')

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault()
		if (!value.trim()) return
		onSearch(value.trim())
	}

	return (
		<form onSubmit={handleSubmit} className='relative flex w-full gap-3'>
			<div className='relative flex-1 group'>
				<div className='absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors text-lg'>
					📍
				</div>
				<input
					value={value}
					onChange={(e) => setValue(e.target.value)}
					placeholder={placeholder ?? 'Type location...'}
					className='w-full pl-14 pr-6 py-4 bg-gradient-to-r from-deep/90 to-dark/70 border-2 border-white/20 rounded-2xl text-soft placeholder:text-gray-600 focus:outline-none focus:border-accent focus:shadow-glow transition-all duration-300 font-medium backdrop-blur-sm'
				/>
			</div>
			<button
				type='submit'
				className='px-8 py-4 bg-gradient-to-tr from-primary via-accent to-primary text-white font-black uppercase text-xs tracking-widest rounded-2xl shadow-glow hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-white/20'
			>
				Search
			</button>
		</form>
	)
}
