import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

import { FilterType } from '@/shared/api/types/Filter'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

const initialState = {
	filters: [],
	temp: []
}

type State = {
	filters: SearchRequestFilter
	temp: SearchRequestFilter
}

type Actions = {
	initTemp: () => void
	clearTemp: () => void
	merge: () => void
	add: (filterId: string, optionId: string) => void
	remove: (filterId: string, optionId: string) => void
}

type Store = Actions & State

export const useFilterStore = create<Store>()(
	immer(set => ({
		...initialState,
		initTemp: () =>
			set(state => {
				state.temp = state.filters
			}),
		clearTemp: () =>
			set(() => ({
				temp: []
			})),
		merge: () =>
			set(state => {
				state.filters = state.temp
				state.temp = []
			}),
		add: (filterId, optionId) =>
			set(({ temp }) => {
				const filter = temp.find(filter => filter.id === filterId)

				if (!filter) {
					temp.push({
						id: filterId,
						type: FilterType.OPTION,
						optionsIds: [optionId]
					})
					return
				}

				filter.optionsIds.push(optionId)
			}),
		remove: (filterId, optionId) =>
			set(({ temp }) => {
				const filter = temp.find(filter => filter.id === filterId)
				if (!filter) {
					return
				}

				filter.optionsIds = filter.optionsIds.filter(
					option => option !== optionId
				)

				if (filter.optionsIds.length === 0) {
					temp.splice(temp.indexOf(filter), 1)
				}
			})
	}))
)
