// src/views/products/index.jsx
import React, { useState } from "react";
import { useGetProductsQuery, useDeleteProductMutation } from "@/redux/api/productApi";
import CustomDataTable from "@/components/customTable";
import { createProductColumns } from "./columns";
import ProductFormModal from "./productFormModal";

const ProductsView = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { data: products, isLoading, isFetching, error, refetch } = useGetProductsQuery();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete product "${product.name}"?`)) return;
    await deleteProduct({ id: product._id }).unwrap();
    refetch();
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleModalSuccess = () => {
    refetch();
  };

  const columns = createProductColumns(handleEdit, handleDelete);

  return (
    <div className="container mx-auto py-6 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Products</h1>
      <CustomDataTable
        title="All Products"
        ButtonLabel="Add Product"
        columns={columns}
        data={{ docs: products || [] }}
        isLoading={isLoading}
        isFetching={isFetching}
        addButtonClick={handleAddProduct}
        showButton={true}
        searchable={true}
        sortable={true}
        showRefresh={true}
        onRefresh={refetch}
        emptyMessage="No products found"
      />
      <ProductFormModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        product={selectedProduct}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
};

export default ProductsView;