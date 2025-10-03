export const FETCH_PEOPLE_REQUEST = "people/FETCH_PEOPLE_REQUEST";
export const FETCH_PEOPLE_SUCCESS = "people/FETCH_PEOPLE_SUCCESS";
export const FETCH_PEOPLE_FAILURE = "people/FETCH_PEOPLE_FAILURE";
export const CLEAR_PEOPLE = "people/CLEAR_PEOPLE";

// action creators
export const fetchPeopleRequest = (endpoint) => ({
  type: FETCH_PEOPLE_REQUEST,
  payload: endpoint,
});

export const fetchPeopleSuccess = (data) => ({
  type: FETCH_PEOPLE_SUCCESS,
  payload: data,
});

export const fetchPeopleFailure = (error) => ({
  type: FETCH_PEOPLE_FAILURE,
  payload: error,
});

export const clearPeople = () => ({
  type: CLEAR_PEOPLE,
});
