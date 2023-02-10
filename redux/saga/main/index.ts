import {call, put, takeLeading} from '@redux-saga/core/effects'
import { PayloadAction } from '@reduxjs/toolkit'
import {mainActions} from "@redux/reducers/main";
import {insPostLike} from "@api/main";
import {toastActions} from "@redux/reducers/toast";

function* insPostLikeSaga(action: PayloadAction<number>) {
	try {
		const { data }: { data: number } = yield call(insPostLike, {postId:action.payload})
	} catch (err) {
		yield put(toastActions.addToast({msg:"로그인이 필요합니다.", type:'danger'}))
		console.error(err)
	}
}

export function* mainSaga() {
	yield takeLeading(mainActions.insPostLike, insPostLikeSaga)
}

const main = [mainSaga()]

export default main
