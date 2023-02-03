import axios, { setAuthorizationToken } from '@api/index'
import {call, put, take, takeLeading} from '@redux-saga/core/effects'
import {LoginParamType, loginV1, tokenRefreshV1, TokenType} from '@api/auth'
import { PayloadAction } from '@reduxjs/toolkit'
import { authActions } from '@redux/reducers/auth'
import cookie from 'react-cookies'
import {toastActions} from "@redux/reducers/toast";

function* loginSaga(action: PayloadAction<LoginParamType>) {
	try {
		const { data }: { data: TokenType } = yield call(loginV1, action.payload)
		console.log("loginSaga", data)
		yield put(authActions.loginSuccess({ accessToken: data.accessToken, refreshToken: data.refreshToken }))
	} catch (err) {
		console.error(err)
		yield put(authActions.loginFail())
	}
}

function* loginSuccessSaga(action: PayloadAction<TokenType>) {
	try {
        yield call(setAuthorizationToken, action.payload.accessToken)
		console.log("loginSuccessSaga")
		yield put(toastActions.addToast({msg:'로그인 성공!.'}))
	} catch (err) {
		console.error(err)
	}
}

function* loginFailSaga() {
	try {
		yield put(toastActions.addToast({msg:'로그인에 실패하였습니다.'}))
		console.log("loginFailSaga")
	} catch (err) {
		console.error(err)
	}
}

function* tokenRefreshSaga() {
    try {
		const { data }: { data: TokenType } = yield call(tokenRefreshV1)
		console.log("tokenRefreshSaga", data)
		yield call(setAuthorizationToken, data.accessToken)
	} catch (err) {
		console.error(err)
		yield put(authActions.loginFail())
    }
}

export function* authSaga() {
	yield takeLeading(authActions.login, loginSaga)
	yield takeLeading(authActions.loginSuccess, loginSuccessSaga)
	yield takeLeading(authActions.loginFail, loginFailSaga)
	yield takeLeading(authActions.tokenRefresh, tokenRefreshSaga)
}

const auth = [authSaga()]

export default auth
