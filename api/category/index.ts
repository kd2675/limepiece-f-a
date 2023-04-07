import axios from "@api/index";
import {CategoryType} from "@api/post";

export const selCategoryList = async () => {
    return await axios.get<CategoryType[]>(`/api/category/selCategoryList`);
}
