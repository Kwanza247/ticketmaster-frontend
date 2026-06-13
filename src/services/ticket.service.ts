import api from "./api";

export const getMyTickets =
  async () => {
    const response =
      await api.get(
        "/tickets/my-tickets"
      );

    return response.data;
  };