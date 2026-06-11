import api from "./api";

import {
  LoginRequest,
  LoginResponse,
} from "../types/auth";

export const loginUser = async (
  payload: LoginRequest
) => {
  const response =
    await api.post<LoginResponse>(
      "/auth/login",
      payload
    );

  return response.data;
};