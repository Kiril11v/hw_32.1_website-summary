import { all } from "redux-saga/effects";
import watchTodos from "./todo/todoSaga";
import watchPeople from "./people/peopleSaga";

export default function* rootSaga() {
  yield all([
    watchTodos(),
    watchPeople(),
  ]);
}
