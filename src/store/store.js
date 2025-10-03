// store
import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";

//reducers
import todoReducer from "./todo/todoReducer";
import peopleReducer from "./people/peopleReducer";

// saga
import watchTodos from "./todo/todoSaga";
import rootSaga from "./rootSaga";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    todos: todoReducer,
    people: peopleReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;
