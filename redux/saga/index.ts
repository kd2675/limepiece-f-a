import {all, put} from "@redux-saga/core/effects";
import auth from "@redux/saga/auth";
import {toastActions} from "@redux/reducers/toast";
import {Toast} from "@redux/types/toastType";

export default function* rootSagas() {
    yield all([...auth])
}

export function* addToast({msg}:{msg:Toast}) {
    try {
        yield put(toastActions.addToast(msg))
        console.log("loginSuccessSaga")
    } catch (err) {
        console.error(err)
    }
}