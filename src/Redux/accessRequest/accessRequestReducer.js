import {
  SET_ACCESS_REQUESTS,
  SET_ACCESS_REQUEST_COUNT,
  SET_CREATED_ACCESS_REQUEST,
  SET_CREATE_ACCESS_REQUEST_ERROR,
} from "../../Constant/reducerConstants";

const initialState = {
  requests: [],
  created: null,
  error: "",
  pending: 0,
  reviewed: 0,
  fulfilled: 0,
  rejected: 0,
  total: 0,
};

const accessRequestData = (state = initialState, action) => {
  switch (action.type) {
    case SET_CREATE_ACCESS_REQUEST_ERROR:
      return {
        ...state,
        error: action.payload.error,
        created: null,
      };
    case SET_CREATED_ACCESS_REQUEST:
      return {
        ...state,
        error: "",
        created: action.payload.request,
      };
    case SET_ACCESS_REQUESTS:
      return {
        ...state,
        requests: action.payload.requests || [],
      };
    case SET_ACCESS_REQUEST_COUNT:
      return {
        ...state,
        pending: action.payload.pending || 0,
        reviewed: action.payload.reviewed || 0,
        fulfilled: action.payload.fulfilled || 0,
        rejected: action.payload.rejected || 0,
        total: action.payload.total || 0,
      };
    default:
      return state;
  }
};

export default accessRequestData;
