import api from "./api";

export const applyLeave = async (leaveData) => {
  const response = await api.post("/leaves", leaveData);

  return response.data;
};

export const getMyLeaves = async () => {
  const response = await api.get("/leaves/my-leaves");

  return response.data;
};