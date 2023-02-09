import {all, put} from "@redux-saga/core/effects";
import {toastActions} from "@redux/reducers/toast";
import {Toast} from "@redux/types/toastType";
import auth from "@redux/saga/auth";
import main from "@redux/saga/main";
import detail from "@redux/saga/detail";

export default function* rootSagas() {
    yield all([...auth, ...main, ...detail])
}

export function* addToast({msg}:{msg:Toast}) {
    try {
        yield put(toastActions.addToast(msg))
        console.log("loginSuccessSaga")
    } catch (err) {
        console.error(err)
    }
}