import { useTranslation } from 'react-i18next'

import { useFilterStore } from '@/features/filter/model/useFilterStore.ts'
import { Button } from '@/shared/ui/Button'
import { FormTitle } from '@/shared/ui/FormTitle'

import { useFilterData } from '../../api/useFilterData'
import { FilterGroup } from './FilterGroup'

type Props = {
	titleId: string
	onApply: () => void
}

export const FilterForm = ({ titleId, onApply }: Props) => {
	const { t: tFilter } = useTranslation('filter')
	const { t: tNotFound } = useTranslation('not-found')
	const { isPending, error, data: filterData } = useFilterData()
	const { clearTemp } = useFilterStore()

	if (isPending) {
		return <p className={'text-center'}>{tFilter('loading')}</p>
	}

	if (error) {
		return <p className={'text-center'}>{tNotFound('text')}</p>
	}

	return (
		<form
			className={
				'flex flex-col divide-y-2 divide-[#B4B4B4] *:py-8 *:first:pt-0 *:last:pb-0'
			}
		>
			<header className={'px-8'}>
				<FormTitle id={titleId}>{tFilter('title')}</FormTitle>
			</header>
			{filterData.map(filterItem => (
				<FilterGroup
					key={filterItem.id}
					filterItem={filterItem}
				></FilterGroup>
			))}
			<footer className={'grid grid-cols-[1fr_auto_1fr] items-center'}>
				<Button
					type={'button'}
					className={'col-start-2 w-46'}
					aria-haspopup={'dialog'}
					onClick={onApply}
				>
					{tFilter('apply')}
				</Button>
				<Button
					type={'button'}
					className={'col-start-3 justify-self-end'}
					variant={'tertiary'}
					onClick={clearTemp}
				>
					{tFilter('clearAll')}
				</Button>
			</footer>
		</form>
	)
}
