// shopzoneUi/src/views/categories/index.jsx
import React, { useState } from "react";
import {
  useGetCategoriesQuery,
  useDeleteCategoryMutation,
} from "@/redux/api/categoryApi";
import CustomDataTable from "@/components/customTable";
import { createCategoryColumns } from "./columns";
import CategoryFormModal from "./categoryFormModal";

const CategoriesView = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const {
    data: categories,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetCategoriesQuery();
  const [deleteCategory, { isLoading: isDeleting }] =
    useDeleteCategoryMutation();

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleDelete = async (category) => {
    if (!window.confirm(`Delete category "${category.name}"?`)) return;
    await deleteCategory({ id: category._id }).unwrap();
    refetch();
  };

  const handleAddCategory = () => {
    setSelectedCategory(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedCategory(null);
  };

  const handleModalSuccess = () => {
    refetch();
  };

  const columns = createCategoryColumns(handleEdit, handleDelete);

  return (
    <div className="container mx-auto py-6 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
      <CustomDataTable
        title="All Categories"
        ButtonLabel="Add Category"
        columns={columns}
        data={{ docs: categories || [] }}
        isLoading={isLoading}
        isFetching={isFetching}
        addButtonClick={handleAddCategory}
        showButton={true}
        searchable={true}
        sortable={true}
        showRefresh={true}
        onRefresh={refetch}
        emptyMessage="No categories found"
      />
      <CategoryFormModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        category={selectedCategory}
        onSuccess={handleModalSuccess}
      />
    </div>
  );
};

export default CategoriesView;
