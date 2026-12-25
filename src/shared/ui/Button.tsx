import { ComponentProps } from 'react'

const variants = {
	primary: 'bg-[#FF5F00] text-white p-6 font-semibold',
	secondary: 'border-[#B4B4B4] text-[#474747] border-2 p-6 font-semibold',
	tertiary: ' text-[#078691] font-medium underline'
}

type Props = ComponentProps<'button'> & {
	variant?: 'primary' | 'secondary' | 'tertiary'
}

export const Button = ({
	variant = 'primary',
	className,
	children,
	...props
}: Props) => {
	return (
		<button
			className={`${className} ${variants[variant]} cursor-pointer rounded-2xl`}
			{...props}
		>
			{children}
		</button>
	)
}
