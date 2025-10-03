import {
  FETCH_PEOPLE_REQUEST,
  FETCH_PEOPLE_SUCCESS,
  FETCH_PEOPLE_FAILURE,
  CLEAR_PEOPLE,
} from "./peopleActions";

const initialState = {
  data: null,
  loading: false,
  error: null,
};

export default function peopleReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_PEOPLE_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_PEOPLE_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case FETCH_PEOPLE_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case CLEAR_PEOPLE:
      return { ...initialState };
    default:
      return state;
  }
}
