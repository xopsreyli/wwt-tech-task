import { ComponentProps, useEffect, useRef } from 'react'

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

	return (
		<dialog
			ref={dialogRef}
			className={
				'w-auto inset-20 rounded-2xl p-8 backdrop:bg-[#1b1b1b]/30 backdrop:backdrop-blur-md'
			}
			{...{ closedby }}
			onClose={onClose}
			{...props}
		>
			{children}
		</dialog>
	)
}
