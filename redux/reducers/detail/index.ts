import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import {InsPostCommentParamType} from "@api/detail";

export type DetailReducerType = {

}

const initState: DetailReducerType = {

}

const detailReducer = createSlice({
    name: 'detail',
    initialState: initState,
    reducers: {
        // insComment: (state, action: PayloadAction<InsPostCommentParamType>) => {
        //
        // },
    },
})

const { actions, reducer: detail } = detailReducer

export const detailActions = actions
export default detail
