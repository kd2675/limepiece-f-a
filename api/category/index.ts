import axios, { BaseResponseType } from '@api/index'
import { CategoryType } from 'api/feed'

export const selCategoryList = async () => {
	return await axios.get<BaseResponseType<CategoryType[]>>(`/api/limepiece/category/ctf/selCategoryList`)
}
