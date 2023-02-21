import {all, put} from "@redux-saga/core/effects";
import {alertActions} from "@redux/reducers/alert";
import {Alert} from "@redux/types/alertType";
import auth from "@redux/saga/auth";
import main from "@redux/saga/main";
import detail from "@redux/saga/detail";

export default function* rootSagas() {
    yield all([...auth, ...main, ...detail])
}

export function* addAlert({msg}:{msg:Alert}) {
    try {
        yield put(alertActions.addAlert(msg))
        console.log("loginSuccessSaga")
    } catch (err) {
        console.error(err)
    }
}