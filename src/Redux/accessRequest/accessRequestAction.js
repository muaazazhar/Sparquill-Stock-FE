import {
  CREATE_ACCESS_REQUEST,
  GET_ACCESS_REQUESTS,
  GET_ACCESS_REQUEST_COUNT,
  SEARCH_ACCESS_REQUESTS,
  SELECT_ACCESS_REQUEST_STATUS,
  UPDATE_ACCESS_REQUEST,
} from "../../Constant/reducerConstants";

export const createAccessRequest = (data) => ({
  type: CREATE_ACCESS_REQUEST,
  data,
});

export const getAccessRequests = (status) => ({
  type: GET_ACCESS_REQUESTS,
  status,
});

export const getAccessRequestCount = () => ({
  type: GET_ACCESS_REQUEST_COUNT,
});

export const updateAccessRequest = (data) => ({
  type: UPDATE_ACCESS_REQUEST,
  data,
});

export const searchAccessRequests = (data) => ({
  type: SEARCH_ACCESS_REQUESTS,
  search: data.search,
  status: data.status,
});

export const selectAccessRequestStatus = (status) => ({
  type: SELECT_ACCESS_REQUEST_STATUS,
  status,
});
