type MetricItem = {
	label: string
	value: string
	sub?: string
}

type Props = {
	items: MetricItem[]
}

export const MetricGrid = ({ items }: Props) => (
	<div className='grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4'>
		{items.map((item) => (
			<div
				key={item.label}
				className='group relative overflow-hidden bg-gradient-to-br from-deep/80 via-dark/60 to-deep/90 p-6 rounded-3xl border-2 border-white/10 hover:border-accent/40 transition-all duration-500 shadow-card hover:shadow-glow hover:-translate-y-1'
			>
				<div className='absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary/20 to-transparent rounded-full blur-xl' />
				<div className='relative z-10'>
					<p className='text-[10px] font-black uppercase text-gray-500 tracking-widest mb-3'>
						{item.label}
					</p>
					<p className='text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-soft to-info group-hover:from-primary group-hover:to-accent transition-all duration-300'>
						{item.value}
					</p>
					{item.sub ? <p className='text-xs text-accent mt-2 font-bold'>{item.sub}</p> : null}
				</div>
			</div>
		))}
	</div>
)
