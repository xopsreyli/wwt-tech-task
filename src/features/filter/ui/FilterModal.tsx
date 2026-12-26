import { useState } from 'react'

import { Modal } from '@/shared/ui/Modal'

import { FilterConfirmation } from './FilterConfirmation'
import { FilterForm } from './FilterForm/FilterForm'

type Props = {
	isOpen: boolean
	onClose: () => void
}

export const FilterModal = ({ isOpen, onClose }: Props) => {
	const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)

	const handleConfirmationOpen = () => setIsConfirmationOpen(true)
	const handleConfirmationClose = () => setIsConfirmationOpen(false)
	const onConfirm = () => {
		handleConfirmationClose()
		onClose()
	}

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
		>
			<FilterForm onApply={handleConfirmationOpen}></FilterForm>

			<Modal
				isOpen={isConfirmationOpen}
				onClose={handleConfirmationClose}
			>
				<FilterConfirmation onConfirm={onConfirm}></FilterConfirmation>
			</Modal>
		</Modal>
	)
}
