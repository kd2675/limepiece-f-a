import { call, getContext, takeLeading } from '@redux-saga/core/effects'
import { PayloadAction } from '@reduxjs/toolkit'
import { detailActions } from '@redux/reducers/detail'
import { insFeedComment, InsFeedCommentParamType } from '@api/detail'

function* insCommentSaga(action: PayloadAction<InsFeedCommentParamType>) {
	try {
	} catch (err) {
		console.error(err)
	}
}

export function* detailSaga() {
	// yield takeLeading(detailActions.insComment, insCommentSaga)
}

const detail = [detailSaga()]

export default detail
