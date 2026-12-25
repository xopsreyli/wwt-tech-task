import { ComponentProps, SyntheticEvent, useEffect, useRef } from 'react'

import { CloseBtn } from './CloseBtn'

type Props = ComponentProps<'dialog'> & {
	isOpen: boolean
	closedby?: 'any' | 'closerequest' | 'none'
	onClose: () => void
}

export const Modal = ({
	isOpen,
	closedby = 'any',
	onClose,
	children,
	...props
}: Props) => {
	const dialogRef = useRef<HTMLDialogElement>(null)

	useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog) {
			return
		}

		if (isOpen && !dialog.open) {
			dialog.showModal()
		}
		if (!isOpen && dialog.open) {
			dialog.close()
		}
	}, [isOpen])

	const handleClose = (e: SyntheticEvent<HTMLDialogElement>) => {
		if (e.target === e.currentTarget) {
			onClose()
		}
	}

	return (
		<dialog
			ref={dialogRef}
			className={
				'w-auto max-h-[calc(100dvh-160px)] inset-20 rounded-2xl p-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden backdrop:bg-[#1b1b1b]/30 backdrop:backdrop-blur-md'
			}
			{...{ closedby }}
			onClose={handleClose}
			{...props}
		>
			<CloseBtn onClick={onClose} />
			{children}
		</dialog>
	)
}
