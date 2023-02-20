import { call, getContext, put, takeLeading } from '@redux-saga/core/effects'
import { PayloadAction } from '@reduxjs/toolkit'
import { mainActions } from '@redux/reducers/main'
import { delPost, DelPostType, insPost, insPostLike, InsPostType } from '@api/main'
import { toastActions } from '@redux/reducers/toast'
import { NextRouter } from 'next/router'

function* insPostSaga(action: PayloadAction<InsPostType>) {
	const router: NextRouter = yield getContext('router')

	try {
		const { data }: { data: number } = yield call(insPost, action.payload)
		if (data == 1) {
			yield put(toastActions.addToast({ msg: '게시글이 저장되었습니다.', type: 'suc' }))
			setTimeout(() => {
				router.push('/')
			}, 2000)
		} else {
			yield put(toastActions.addToast({ msg: '서버오류', type: 'danger' }))
		}
	} catch (err) {
		yield put(toastActions.addToast({ msg: '로그인이 필요합니다.', type: 'danger' }))
		console.error(err)
	}
}

function* delPostSaga(action: PayloadAction<DelPostType>) {
	const router: NextRouter = yield getContext('router')

	try {
		const { data }: { data: number } = yield call(delPost, action.payload)
		if (data == 1) {
			router.back()
			yield put(toastActions.addToast({msg: '게시글이  삭제되었습니다.', type: 'suc'}))
		} else {
			yield put(toastActions.addToast({ msg: '서버오류', type: 'danger' }))
		}
	} catch (err) {
		yield put(toastActions.addToast({ msg: '서버 통신 실패', type: 'danger' }))
		console.error(err)
	}
}

function* insPostLikeSaga(action: PayloadAction<number>) {
	try {
		const { data }: { data: number } = yield call(insPostLike, { postId: action.payload })
	} catch (err) {
		yield put(toastActions.addToast({ msg: '로그인이 필요합니다.', type: 'danger' }))
		console.error(err)
	}
}

export function* mainSaga() {
	yield takeLeading(mainActions.insPost, insPostSaga)
	yield takeLeading(mainActions.delPost, delPostSaga)
	yield takeLeading(mainActions.insPostLike, insPostLikeSaga)
}

const main = [mainSaga()]

export default main
