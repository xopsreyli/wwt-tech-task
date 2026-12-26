import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FilterModal } from '@/features/filter'
import { useFilterStore } from '@/features/filter/model/useFilterStore.ts'
import { Button } from '@/shared/ui/Button'

export const App = () => {
	const { t } = useTranslation('home')
	const [isFilterOpen, setIsFilterOpen] = useState(false)
	const { filters, initTemp, clearTemp } = useFilterStore()

	const handleOpenFilter = () => {
		initTemp()
		setIsFilterOpen(true)
	}
	const handleCloseFilter = () => {
		setIsFilterOpen(false)
		clearTemp()
	}

	return (
		<section className="w-full min-h-dvh flex flex-col items-center justify-center p-10">
			<h1 className="text-6xl mb-12">{t('title')}</h1>
			<pre className={'mb-4'}>{JSON.stringify(filters, null, 2)}</pre>
			<Button
				type={'button'}
				variant={'primary'}
				className={'w-40'}
				aria-haspopup={'dialog'}
				onClick={handleOpenFilter}
			>
				{t('openFilter')}
			</Button>
			<FilterModal
				isOpen={isFilterOpen}
				onClose={handleCloseFilter}
			></FilterModal>
		</section>
	)
}
