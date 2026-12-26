import { useTranslation } from 'react-i18next'

import { useFilterStore } from '@/features/filter/model/useFilterStore.ts'
import { Button } from '@/shared/ui/Button'
import { FormTitle } from '@/shared/ui/FormTitle'

type Props = {
	titleId: string
	onConfirm: () => void
}

export const FilterConfirmation = ({ titleId, onConfirm }: Props) => {
	const { t } = useTranslation('filter')
	const { merge } = useFilterStore()

	const handleUseOld = () => {
		onConfirm()
	}
	const handleApply = () => {
		merge()
		onConfirm()
	}

	return (
		<>
			<header className={'mb-30'}>
				<FormTitle id={titleId}>{t('confirmation.title')}</FormTitle>
			</header>
			<footer className={'flex items-center justify-center gap-8'}>
				<Button
					type={'button'}
					className={'flex-1 max-w-70'}
					variant={'secondary'}
					onClick={handleUseOld}
				>
					{t('confirmation.useOld')}
				</Button>
				<Button
					type={'button'}
					className={'flex-1 max-w-70'}
					variant={'primary'}
					onClick={handleApply}
				>
					{t('confirmation.apply')}
				</Button>
			</footer>
		</>
	)
}
