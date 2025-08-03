// shopzoneUi/src/views/categories/categoryFormModal.jsx
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { categorySchema } from "./schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useCreateCategoryMutation, useUpdateCategoryMutation } from "@/redux/api/categoryApi";

const CategoryFormModal = ({ isOpen, onClose, category = null, onSuccess = () => {} }) => {
  const isEditing = !!category;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: "", description: "" }
  });

  const [createCategory, { isLoading: isCreating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: isUpdating }] = useUpdateCategoryMutation();

  useEffect(() => {
    if (isOpen) {
      if (isEditing && category) {
        reset({ name: category.name || "", description: category.description || "" });
      } else {
        reset({ name: "", description: "" });
      }
    }
  }, [isOpen, isEditing, category, reset]);

  const onSubmit = async (data) => {
    try {
      if (isEditing) {
        await updateCategory({ id: category._id, ...data }).unwrap();
      } else {
        await createCategory(data).unwrap();
      }
      onSuccess();
      handleClose();
    } catch (error) {
      // Optionally show a toast or error message here
      console.error("Category form error:", error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const isLoading = isSubmitting || isCreating || isUpdating;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Category" : "Add Category"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...register("name")} disabled={isLoading} />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Input id="description" {...register("description")} disabled={isLoading} />
            {errors.description && <p className="text-sm text-red-500">{errors.description.message}</p>}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose} disabled={isLoading}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>{isEditing ? "Update" : "Create"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CategoryFormModal;