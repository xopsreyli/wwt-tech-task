import { ComponentProps } from 'react'

const variants = {
	primary: 'bg-[#FF5F00] text-white',
	secondary: 'border-[#B4B4B4] text-[#474747] border-2'
}

type Props = ComponentProps<'button'> & {
	variant?: 'primary' | 'secondary'
}

export const Button = ({
	variant = 'primary',
	className,
	children,
	...props
}: Props) => {
	return (
		<button
			className={`${className} ${variants[variant]} cursor-pointer rounded-2xl py-4 px-2 font-semibold`}
			{...props}
		>
			{children}
		</button>
	)
}
