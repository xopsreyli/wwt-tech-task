import { ComponentProps } from 'react'

type Props = Omit<ComponentProps<'input'>, 'type'> & {
	label: string
}

export const CheckBox = ({ label, ...props }: Props) => {
	return (
		<label className={'cursor-pointer flex items-center gap-4'}>
			<input
				className={
					'cursor-pointer size-5 shrink-0 appearance-none border-2 border-[#31393C] rounded checked:bg-[#31393C]'
				}
				type="checkbox"
				{...props}
			/>
			{label}
		</label>
	)
}
