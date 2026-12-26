import * as React from 'react'
import { ComponentProps } from 'react'

type Props = ComponentProps<'h2'> & {
	children: React.ReactNode
}

export const FormTitle = ({ children, ...props }: Props) => {
	return (
		<h2
			className={'text-center text-[40px] font-medium'}
			{...props}
		>
			{children}
		</h2>
	)
}
