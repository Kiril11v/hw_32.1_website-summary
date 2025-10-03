
import { call, put, takeEvery } from "redux-saga/effects";
import {
  FETCH_PEOPLE_REQUEST,
  fetchPeopleSuccess,
  fetchPeopleFailure,
} from "./peopleActions";

function* fetchPeopleSaga(action) {
  try {
    const endpoint = action.payload?.trim() || "people/1";
    const url = endpoint.startsWith("http")
      ? endpoint
      : `https://swapi.py4e.com/api/${endpoint.replace(/^\/+/g, "")}`;

    const res = yield call(fetch, url);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    const data = yield res.json();
    yield put(fetchPeopleSuccess(data));
  } catch (error) {
    yield put(fetchPeopleFailure(error.message));
  }
}

export default function* watchPeople() {
  yield takeEvery(FETCH_PEOPLE_REQUEST, fetchPeopleSaga);
}
