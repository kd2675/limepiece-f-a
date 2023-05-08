import axios from '@api/index'
import { CategoryType } from 'api/feed'

export const selCategoryList = async () => {
	return await axios.get<CategoryType[]>(`/api/category/selCategoryList`)
}
