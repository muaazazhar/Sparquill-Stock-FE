import { put, takeEvery, debounce, takeLatest } from "redux-saga/effects";
import {
  CREATE_ACCESS_REQUEST,
  GET_ACCESS_REQUESTS,
  GET_ACCESS_REQUEST_COUNT,
  SEARCH_ACCESS_REQUESTS,
  SELECT_ACCESS_REQUEST_STATUS,
  SET_ACCESS_REQUESTS,
  SET_ACCESS_REQUEST_COUNT,
  SET_CREATED_ACCESS_REQUEST,
  SET_CREATE_ACCESS_REQUEST_ERROR,
  UPDATE_ACCESS_REQUEST,
} from "../../Constant/reducerConstants";
import { fetchRequest } from "../../utils/fetchRequest";

function* createAccessRequest({ data }) {
  const res = yield fetchRequest("/access-requests", "POST", data);
  if (res.error) {
    yield put({
      type: SET_CREATE_ACCESS_REQUEST_ERROR,
      payload: { error: res.message || "Unable to submit access request" },
    });
  } else {
    yield put({
      type: SET_CREATED_ACCESS_REQUEST,
      payload: { request: res },
    });
  }
}

function* getAccessRequests({ status }) {
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  const res = yield fetchRequest(`/access-requests${query}`, "GET");
  if (!res.error) {
    yield put({
      type: SET_ACCESS_REQUESTS,
      payload: { requests: Array.isArray(res) ? res : [] },
    });
  }
}

function* getAccessRequestCount() {
  const res = yield fetchRequest("/access-requests/count", "GET");
  if (!res.error) {
    yield put({
      type: SET_ACCESS_REQUEST_COUNT,
      payload: res,
    });
  }
}

function* updateAccessRequest({ data }) {
  const { id, ...body } = data;
  const res = yield fetchRequest(`/access-requests/${id}`, "PATCH", body);
  if (!res.error) {
    yield put({ type: GET_ACCESS_REQUESTS });
    yield put({ type: GET_ACCESS_REQUEST_COUNT });
  }
}

function* searchAccessRequests(action) {
  const search = action.search;
  const status = action.status;
  if (!search && !status) {
    yield put({ type: GET_ACCESS_REQUESTS });
    return;
  }
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (status) params.set("status", status);
  const res = yield fetchRequest(
    `/access-requests/search?${params.toString()}`,
    "GET"
  );
  if (!res.error) {
    yield put({
      type: SET_ACCESS_REQUESTS,
      payload: { requests: Array.isArray(res) ? res : [] },
    });
  }
}

export default function* accessRequestSaga() {
  yield takeEvery(CREATE_ACCESS_REQUEST, createAccessRequest);
  yield takeEvery(GET_ACCESS_REQUESTS, getAccessRequests);
  yield takeEvery(GET_ACCESS_REQUEST_COUNT, getAccessRequestCount);
  yield takeEvery(UPDATE_ACCESS_REQUEST, updateAccessRequest);
  yield debounce(400, SEARCH_ACCESS_REQUESTS, searchAccessRequests);
  yield takeLatest(SELECT_ACCESS_REQUEST_STATUS, searchAccessRequests);
}
