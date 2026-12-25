import * as React from 'react'

type Props = {
	children: React.ReactNode
}

export const FormTitle = ({ children }: Props) => {
	return <h2 className={'text-center text-[40px] font-medium'}>{children}</h2>
}
