import CloseIcon from '@/shared/ui/icons/close.svg'

type Props = {
	onClick: () => void
}

export const CloseBtn = ({ onClick }: Props) => {
	return (
		<button
			type="button"
			className={
				'cursor-pointer absolute top-8 right-8 size-6 grid place-items-center text-[#31393C]'
			}
			onClick={onClick}
		>
			<CloseIcon className={'w-full'} />
		</button>
	)
}
