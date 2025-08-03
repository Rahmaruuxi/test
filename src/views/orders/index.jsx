// src/views/orders/index.jsx
import React, { useState } from "react";
import { useGetOrdersQuery, useDeleteOrderMutation } from "@/redux/api/orderApi";
import CustomDataTable from "@/components/customTable";
import { createOrderColumns } from "./columns";
import OrderFormModal from "./orderFormModal";

const OrdersView = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { data: orders, isLoading, isFetching, error, refetch } = useGetOrdersQuery();
  const [deleteOrder, { isLoading: isDeleting }] = useDeleteOrderMutation();

  const handleEdit = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleDelete = async (order) => {
    if (!window.confirm(`Delete order for user "${order.user}"?`)) return;
    await deleteOrder({ id: order._id }).unwrap();
    refetch();
  };

  const handleAddOrder = () => {
    setSelectedOrder(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedOrder(null);
  };

  const handleModalSuccess = () => {
    refetch();
  };

  const columns = createOrderColumns(handleEdit, handleDelete);

  return (
    <div className="container mx-auto py-6 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
      <CustomDataTable
        title="All Orders"
        ButtonLabel="Add Order"
        columns={columns}
        data={{ docs: orders || [] }}
        isLoading={isLoading}
        isFetching={isFetching}
        addButtonClick={handleAddOrder}
        showButton={true}
        searchable={true}
        sortable={true}
        showRefresh={true}
        onRefresh={refetch}
        emptyMessage="No orders found"
      />
      <OrderFormModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        order={selectedOrder}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
};

export default OrdersView;