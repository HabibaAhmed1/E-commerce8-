
import { useEffect, useState } from "react";

import {
  getAllUsers,
  addUser,
  updateUser,
  deleteUser,
} from "../api/user.api";

import LoadingSpinner from "../components/ui/LoadingSpinner";

import UsersHeader from "../components/users/UsersHeader";
import UsersAlerts from "../components/users/UsersAlerts";
import UsersStats from "../components/users/UsersStats";
import UsersTable from "../components/users/UsersTable";
import UserModal from "../components/users/UserModal";

const emptyForm = {
  username: "",
  email: "",
  password: "",
  phone: "",
};

const emptyEditForm = {
  username: "",
  phone: "",
  avatar: "",
};

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState(emptyEditForm);
  const [updatingId, setUpdatingId] = useState(null);

  const [deletingId, setDeletingId] = useState(null);
  const [localRoles, setLocalRoles] = useState({});

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllUsers();
      const data = response.data;

      const usersList = Array.isArray(data)
        ? data
        : data.users || data.data || [];

      setUsers(usersList);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Form handlers
  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleEditFormChange = (event) => {
    const { name, value } = event.target;

    setEditForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // Open create modal
  const openCreateModal = () => {
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setShowCreateModal(true);
  };

  // Close create modal
  const closeCreateModal = () => {
    if (creating) return;

    setShowCreateModal(false);
    setForm(emptyForm);
  };

  // Create user
  const handleCreate = async (event) => {
    event.preventDefault();

    try {
      setCreating(true);
      setError("");
      setSuccess("");

      const payload = {
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
      };

      if (form.phone.trim()) {
        payload.phone = form.phone.trim();
      }

      await addUser(payload);

      setForm(emptyForm);
      setShowCreateModal(false);
      setSuccess("User created successfully.");

      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create user."
      );
    } finally {
      setCreating(false);
    }
  };

  // Delete user
  const handleDelete = async (user) => {
    const userId = user._id || user.id;

    if (!userId) {
      setError("Cannot delete user: ID is missing.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ${
        user.username || user.email
      }?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(userId);
      setError("");
      setSuccess("");

      await deleteUser(userId);

      setUsers((current) =>
        current.filter(
          (item) => (item._id || item.id) !== userId
        )
      );

      setLocalRoles((current) => {
        const updated = { ...current };
        delete updated[userId];
        return updated;
      });

      setSuccess("User deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete user."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Open edit modal
  const handleEdit = (user) => {
    setError("");
    setSuccess("");

    setEditingUser(user);

    setEditForm({
      username: user.username || "",
      phone: user.phone || "",
      avatar: user.avatar || "",
    });
  };

  // Close edit modal
  const closeEditModal = () => {
    if (updatingId !== null) return;

    setEditingUser(null);
  };

  // Update user
  const handleUpdate = async (event) => {
    event.preventDefault();

    const userId = editingUser?._id || editingUser?.id;

    if (!userId) {
      setError("User ID is missing.");
      return;
    }

    try {
      setUpdatingId(userId);
      setError("");
      setSuccess("");

      const payload = {
        username: editForm.username.trim(),
        phone: editForm.phone.trim(),
        avatar: editForm.avatar.trim(),
      };

      const response = await updateUser(userId, payload);
      const updatedUser = response.data?.user;

      setUsers((current) =>
        current.map((user) =>
          (user._id || user.id) === userId
            ? { ...user, ...(updatedUser || payload) }
            : user
        )
      );

      setEditingUser(null);
      setSuccess("User updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update user."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Toggle role (interface only)
  const handleToggleRole = (user) => {
    const userId = user._id || user.id;

    if (!userId) {
      setError("User ID is missing.");
      return;
    }

    const currentRole = (
      localRoles[userId] || user.role || "customer"
    ).toLowerCase();

    if (!["admin", "customer"].includes(currentRole)) {
      setError("This user's role cannot be toggled.");
      return;
    }

    const newRole =
      currentRole === "admin" ? "customer" : "admin";

    setLocalRoles((current) => ({
      ...current,
      [userId]: newRole,
    }));

    setError("");
    setSuccess(
      `Role changed to ${newRole} in the interface only.`
    );
  };

  // Get current role
  const getRole = (user) =>
    (
      localRoles[user._id || user.id] ||
      user.role ||
      "customer"
    ).toLowerCase();

  // Search users
  const filteredUsers = users.filter((user) => {
    const query = search.toLowerCase();

    return (
      (user.username || "").toLowerCase().includes(query) ||
      (user.email || "").toLowerCase().includes(query) ||
      getRole(user).includes(query)
    );
  });

  // Statistics
  const admins = users.filter(
    (user) => getRole(user) === "admin"
  ).length;

  const customers = users.filter(
    (user) => getRole(user) === "customer"
  ).length;

  const verifiedUsers = users.filter(
    (user) => user.isVerified === true
  ).length;

  const stats = [
    {
      label: "Total Users",
      value: users.length,
      icon: "users",
    },
    {
      label: "Admins",
      value: admins,
      icon: "shield",
    },
    {
      label: "Customers",
      value: customers,
      icon: "users",
    },
    {
      label: "Verified",
      value: verifiedUsers,
      icon: "verified",
    },
  ];

  // Loading
  if (loading) {
    return <LoadingSpinner message="Loading users..." />;
  }

  return (
    <main className="min-h-screen w-full space-y-6 bg-[var(--bg-app)] p-4 text-[var(--text-primary)] transition-colors duration-300 sm:p-6 lg:p-8">
      <UsersHeader
        search={search}
        setSearch={setSearch}
        onAddUser={openCreateModal}
      />

      <UsersAlerts
        error={error}
        success={success}
        onClearError={() => setError("")}
        onClearSuccess={() => setSuccess("")}
      />

      <UsersStats stats={stats} />

      <UsersTable
        users={filteredUsers}
        getRole={getRole}
        onEdit={handleEdit}
        onToggleRole={handleToggleRole}
        onDelete={handleDelete}
        deletingId={deletingId}
      />

      {showCreateModal && (
        <UserModal
          mode="create"
          form={form}
          onChange={handleFormChange}
          onSubmit={handleCreate}
          onClose={closeCreateModal}
          loading={creating}
        />
      )}

      {editingUser && (
        <UserModal
          mode="edit"
          form={editForm}
          onChange={handleEditFormChange}
          onSubmit={handleUpdate}
          onClose={closeEditModal}
          loading={updatingId !== null}
        />
      )}
    </main>
  );
}
