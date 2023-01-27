import {all} from "@redux-saga/core/effects";
import auth from "@redux/saga/auth";

export default function* rootSagas() {
    yield all([...auth])
}
