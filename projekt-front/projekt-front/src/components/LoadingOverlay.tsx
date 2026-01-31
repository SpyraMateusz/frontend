type Props = {
	label?: string
}

export const LoadingOverlay = ({ label }: Props) => (
	<div className='flex flex-col items-center justify-center py-20 px-8'>
		<div className='relative mb-8'>
			<div className='w-20 h-20 rounded-full border-4 border-transparent border-t-primary border-r-accent animate-spin' />
			<div
				className='absolute inset-0 w-20 h-20 rounded-full border-4 border-transparent border-b-info border-l-primary animate-spin'
				style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
			/>
			<div className='absolute inset-2 w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-md' />
		</div>
		<p className='text-base font-black uppercase tracking-widest text-gray-500'>
			{label ?? 'Loading Weather Data...'}
		</p>
		<div className='mt-4 flex gap-2'>
			<span
				className='w-2.5 h-2.5 rounded-full bg-gradient-to-r from-primary to-accent animate-bounce shadow-glow'
				style={{ animationDelay: '0ms' }}
			/>
			<span
				className='w-2.5 h-2.5 rounded-full bg-gradient-to-r from-accent to-primary animate-bounce shadow-glow'
				style={{ animationDelay: '200ms' }}
			/>
			<span
				className='w-2.5 h-2.5 rounded-full bg-gradient-to-r from-primary to-accent animate-bounce shadow-glow'
				style={{ animationDelay: '400ms' }}
			/>
		</div>
	</div>
)
