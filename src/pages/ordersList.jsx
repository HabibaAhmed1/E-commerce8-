
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  getAllOrders,
  updateOrderStatus,
} from "../api/order.api";

import OrdersHeader from "../components/orders/OrdersHeader";
import OrdersFilters from "../components/orders/OrdersFilters";
import OrdersTable from "../components/orders/OrdersTable";
import OrdersPagination from "../components/orders/OrdersPagination";
import LoadingSpinner from "../components/ui/LoadingSpinner";

function getCustomerName(user) {
  if (!user) return "Unknown customer";
  if (typeof user === "string") return "Customer";

  return user.username || user.name || user.email || "Customer";
}

export default function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const limit = 15;

  // Fetch Orders
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const params = {
        page: currentPage,
        limit,
        sortBy: "createdAt",
        sortDir: "desc",
      };

      if (status) params.status = status;
      if (paymentStatus) params.paymentStatus = paymentStatus;

      const response = await getAllOrders(params);
      const data = response.data;

      setOrders(data.orders || []);
      setTotal(data.total || 0);
      setCurrentPage(data.currentPage || currentPage);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Failed to fetch orders:", error);

      toast.error(
        error.response?.data?.message || "Failed to load orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [currentPage, status, paymentStatus]);

  // Update Order Status
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);

      await updateOrderStatus(orderId, {
        status: newStatus,
      });

      toast.success("Order status updated successfully");

      await fetchOrders();
    } catch (error) {
      console.error("Failed to update order:", error);

      toast.error(
        error.response?.data?.message ||
          "Could not update order status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Search and Payment Method Filtering
  const filteredOrders = orders.filter((order) => {
    const customerName = getCustomerName(order.user).toLowerCase();
    const orderId = order._id?.toLowerCase() || "";
    const searchValue = search.toLowerCase();

    const matchesSearch =
      orderId.includes(searchValue) ||
      customerName.includes(searchValue);

    const matchesMethod =
      !paymentMethod ||
      order.paymentMethod?.toLowerCase() === paymentMethod;

    return matchesSearch && matchesMethod;
  });

  // Pagination
  const changePage = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
  };

  // Full Page Loading
  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <OrdersHeader total={total} />

      <OrdersFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        paymentStatus={paymentStatus}
        setPaymentStatus={setPaymentStatus}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        onFilterChange={() => setCurrentPage(1)}
      />

      <OrdersTable
        orders={filteredOrders}
        loading={false}
        updatingId={updatingId}
        onStatusChange={handleStatusChange}
      />

      <OrdersPagination
        currentPage={currentPage}
        totalPages={totalPages}
        loading={false}
        onChangePage={changePage}
      />
    </div>
  );
}
