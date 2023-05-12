import { useQuery } from '@tanstack/react-query'
import { selCategoryList } from '@api/category'

export const useSelCategoryList = () => {
	return useQuery(
		['categoryList'],
		async () => {
			const res = await selCategoryList()
			return res.data.data
		},
		{
			refetchOnWindowFocus: false,
		}
	)
}
