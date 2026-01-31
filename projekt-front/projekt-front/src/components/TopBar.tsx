import { NavLink } from 'react-router-dom'
import { UnitSwitch } from './UnitSwitch'

export const TopBar = () => (
	<header className='sticky top-0 z-20 bg-gradient-to-r from-dark via-deep to-dark backdrop-blur-2xl border-b border-primary/30 shadow-card'>
		<div className='flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 px-4 sm:px-8 py-4'>
			<div className='flex items-center gap-3'>
				<div className='relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary via-accent to-primary flex items-center justify-center text-white font-black text-2xl shadow-glow animate-pulse'>
					🌤
					<div className='absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary to-accent opacity-50 blur-md' />
				</div>
				<div>
					<h1 className='text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-soft to-info tracking-tight'>
						SkyWatch
					</h1>
					<p className='text-[10px] text-gray-500 font-semibold uppercase tracking-widest'>
						Live Conditions
					</p>
				</div>
			</div>
			<nav className='flex items-center gap-1 bg-deep/50 rounded-2xl p-1 border border-white/5'>
				<NavLink
					to='/'
					className={({ isActive }) =>
						`px-6 py-2 font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 ${
							isActive
								? 'bg-gradient-to-r from-primary to-accent text-white shadow-glow'
								: 'text-gray-500 hover:text-soft hover:bg-white/5'
						}`
					}
				>
					Dashboard
				</NavLink>
				<NavLink
					to='/favorites'
					className={({ isActive }) =>
						`px-6 py-2 font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 ${
							isActive
								? 'bg-gradient-to-r from-primary to-accent text-white shadow-glow'
								: 'text-gray-500 hover:text-soft hover:bg-white/5'
						}`
					}
				>
					Bookmarks
				</NavLink>
			</nav>
			<UnitSwitch />
		</div>
	</header>
)
