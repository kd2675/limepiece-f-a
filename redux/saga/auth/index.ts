import axios from "@api/index";
import {call, put, takeLeading} from "@redux-saga/core/effects";
import {LoginParamType, loginV1, TokenType} from "@api/login";
import {PayloadAction} from "@reduxjs/toolkit";
import {authActions} from "@redux/reducers/auth";
import cookie from 'react-cookies'

function* login(action: PayloadAction<LoginParamType>) {
    try {
        const {data}:{data:TokenType} = yield call(loginV1, action.payload);
        console.log(data);
        yield put(authActions.loginSuccess());
        //
        // axios.defaults.headers.Authorization = "Bearer " + accessToken;
        //
        //
        // cookie.save("accessToken", accessToken, {
        //     path: "/",
        // });
        // cookie.save("refreshToken", refreshToken, {
        //     path: "/",
        // });
    } catch (err) {
        console.error(err);
        yield put(authActions.loginFail());
    }
}

export function* authSaga() {
    yield takeLeading(authActions.login, login)
}

const auth = [authSaga()]

export default auth