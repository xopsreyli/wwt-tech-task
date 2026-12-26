import { ChangeEvent } from 'react'

import { FilterItem } from '@/shared/api/types/Filter'
import { CheckBox } from '@/shared/ui/CheckBox'

import { useFilterStore } from '../../model/useFilterStore'

type Props = {
	filterItem: FilterItem
}

export const FilterGroup = ({ filterItem }: Props) => {
	const { temp, add, remove } = useFilterStore()

	const handleCheckBoxChange = (e: ChangeEvent<HTMLInputElement>) => {
		const { checked, name, value } = e.target

		if (checked) {
			add(name, value)
		} else {
			remove(name, value)
		}
	}

	const isChecked = (filterId: string, optionId: string): boolean => {
		const tempOptions =
			temp.find(filter => filter.id === filterId)?.optionsIds ?? []

		return tempOptions.includes(optionId)
	}

	return (
		<fieldset aria-description={filterItem.description}>
			<legend className={'w-full float-left text-2xl font-medium mb-6'}>
				{filterItem.name}
			</legend>
			<ul className={'clear-left grid grid-cols-3 gap-4'}>
				{filterItem.options.map(option => (
					<li key={`${filterItem.id}-${option.id}`}>
						<CheckBox
							label={option.name}
							id={option.id}
							name={filterItem.id}
							value={option.id}
							checked={isChecked(filterItem.id, option.id)}
							aria-description={option.description}
							onChange={handleCheckBoxChange}
						></CheckBox>
					</li>
				))}
			</ul>
		</fieldset>
	)
}
