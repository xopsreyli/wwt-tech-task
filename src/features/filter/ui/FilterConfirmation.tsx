import { useTranslation } from 'react-i18next'

import { Button } from '@/shared/ui/Button'
import { FormTitle } from '@/shared/ui/FormTitle'

export const FilterConfirmation = () => {
	const { t } = useTranslation('filter')

	return (
		<>
			<header className={'mb-30'}>
				<FormTitle>{t('confirmation.title')}</FormTitle>
			</header>
			<footer className={'flex items-center justify-center gap-8'}>
				<Button
					type={'button'}
					className={'flex-1 max-w-70'}
					variant={'secondary'}
				>
					{t('confirmation.useOld')}
				</Button>
				<Button
					type={'button'}
					className={'flex-1 max-w-70'}
					variant={'primary'}
				>
					{t('confirmation.apply')}
				</Button>
			</footer>
		</>
	)
}
