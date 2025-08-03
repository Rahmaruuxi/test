// src/views/products/productFormModal.jsx
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema } from "./schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useCreateProductMutation, useUpdateProductMutation } from "@/redux/api/productApi";

const ProductFormModal = ({ isOpen, onClose, product = null, onSuccess = () => {} }) => {
  const isEditing = !!product;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: { name: "", price: 0, description: "", stock: 0, category: "" }
  });

  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();

  useEffect(() => {
    if (isOpen) {
      if (isEditing && product) {
        reset({
          name: product.name || "",
          price: product.price || 0,
          description: product.description || "",
          stock: product.stock || 0,
          category: product.category || "",
        });
      } else {
        reset({ name: "", price: 0, description: "", stock: 0, category: "" });
      }
    }
  }, [isOpen, isEditing, product, reset]);

  const onSubmit = async (data) => {
    try {
      if (isEditing) {
        await updateProduct({ id: product._id, ...data }).unwrap();
      } else {
        await createProduct(data).unwrap();
      }
      onSuccess();
      handleClose();
    } catch (error) {
      // Optionally show a toast or error message here
      console.error("Product form error:", error);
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
          <DialogTitle>{isEditing ? "Edit Product" : "Add Product"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...register("name")} disabled={isLoading} />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>
          <div>
            <Label htmlFor="price">Price</Label>
            <Input id="price" type="number" step="0.01" {...register("price", { valueAsNumber: true })} disabled={isLoading} />
            {errors.price && <p className="text-sm text-red-500">{errors.price.message}</p>}
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Input id="description" {...register("description")} disabled={isLoading} />
            {errors.description && <p className="text-sm text-red-500">{errors.description.message}</p>}
          </div>
          <div>
            <Label htmlFor="stock">Stock</Label>
            <Input id="stock" type="number" {...register("stock", { valueAsNumber: true })} disabled={isLoading} />
            {errors.stock && <p className="text-sm text-red-500">{errors.stock.message}</p>}
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Input id="category" {...register("category")} disabled={isLoading} />
            {errors.category && <p className="text-sm text-red-500">{errors.category.message}</p>}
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

export default ProductFormModal;