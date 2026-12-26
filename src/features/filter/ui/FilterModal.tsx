import { useId, useState } from 'react'

import { Modal } from '@/shared/ui/Modal'

import { FilterConfirmation } from './FilterConfirmation'
import { FilterForm } from './FilterForm/FilterForm'

type Props = {
	isOpen: boolean
	onClose: () => void
}

export const FilterModal = ({ isOpen, onClose }: Props) => {
	const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)
	const filterTitleId = useId()
	const confirmationTitleId = useId()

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
			aria-labelledby={filterTitleId}
		>
			<FilterForm
				titleId={filterTitleId}
				onApply={handleConfirmationOpen}
			></FilterForm>

			<Modal
				isOpen={isConfirmationOpen}
				onClose={handleConfirmationClose}
				aria-labelledby={confirmationTitleId}
			>
				<FilterConfirmation
					titleId={confirmationTitleId}
					onConfirm={onConfirm}
				></FilterConfirmation>
			</Modal>
		</Modal>
	)
}
