import { useQuery } from '@tanstack/react-query'

import { FilterItem } from '@/shared/api/types/Filter'
import filterDataUrl from '@/shared/temp/filterData.json?url'

const getFilterData = async (): Promise<FilterItem[]> => {
	const response = await fetch(filterDataUrl)

	if (!response.ok) {
		throw new Error('Failed to load filters')
	}

	const data = await response.json()

	return data.filterItems
}

export const useFilterData = () =>
	useQuery({
		queryKey: ['filterData'],
		queryFn: getFilterData
	})
