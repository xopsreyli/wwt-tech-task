import { FilterItem } from '@/shared/api/types/Filter'
import { CheckBox } from '@/shared/ui/CheckBox'

type Props = {
	filterItem: FilterItem
}

export const FilterGroup = ({ filterItem }: Props) => {
	return (
		<fieldset>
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
						></CheckBox>
					</li>
				))}
			</ul>
		</fieldset>
	)
}
