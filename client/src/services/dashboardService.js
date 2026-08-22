import api from "./api";

export const getHRStats = async () => {
  const response = await api.get(
    "/dashboard/hr-stats"
  );

  return response.data;
};