// src/views/orderItems/index.jsx
import React, { useState } from "react";
import { useGetOrderItemsQuery, useDeleteOrderItemMutation } from "@/redux/api/orderItemApi";
import CustomDataTable from "@/components/customTable";
import { createOrderItemColumns } from "./columns";
import OrderItemFormModal from "./orderItemFormModal";

const OrderItemsView = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrderItem, setSelectedOrderItem] = useState(null);
  const { data: orderItems, isLoading, isFetching, error, refetch } = useGetOrderItemsQuery();
  const [deleteOrderItem, { isLoading: isDeleting }] = useDeleteOrderItemMutation();

  const handleEdit = (orderItem) => {
    setSelectedOrderItem(orderItem);
    setIsModalOpen(true);
  };

  const handleDelete = async (orderItem) => {
    if (!window.confirm(`Delete order item "${orderItem.product?.name || orderItem.product}"?`)) return;
    await deleteOrderItem({ id: orderItem._id }).unwrap();
    refetch();
  };

  const handleAddOrderItem = () => {
    setSelectedOrderItem(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedOrderItem(null);
  };

  const handleModalSuccess = () => {
    refetch();
  };

  const columns = createOrderItemColumns(handleEdit, handleDelete);

  return (
    <div className="container mx-auto py-6 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Order Items</h1>
      <CustomDataTable
        title="All Order Items"
        ButtonLabel="Add Order Item"
        columns={columns}
        data={{ docs: orderItems || [] }}
        isLoading={isLoading}
        isFetching={isFetching}
        addButtonClick={handleAddOrderItem}
        showButton={true}
        searchable={true}
        sortable={true}
        showRefresh={true}
        onRefresh={refetch}
        emptyMessage="No order items found"
      />
      <OrderItemFormModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        orderItem={selectedOrderItem}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
};

export default OrderItemsView; 