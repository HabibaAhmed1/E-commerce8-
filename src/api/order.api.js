import api from "./axios";

// Get All Orders
export const getAllOrders = (params = {}) =>
  api.get("/orders/admin", { params });

// Get Order Details
export const getOrderById = (id) =>
  api.get(`/orders/admin/${id}`);

// Update Order Status
export const updateOrderStatus = (id, statusData) =>
  api.patch(`/orders/admin/${id}/status`, statusData);

// Get All Active Carts (Admin)
export const getAllCarts = (params = {}) =>
  api.get("/orders/admin/carts", { params });