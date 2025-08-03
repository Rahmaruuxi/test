// src/views/orders/orderFormModal.jsx
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { orderSchema } from "./schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useCreateOrderMutation, useUpdateOrderMutation } from "@/redux/api/orderApi";

const OrderFormModal = ({ isOpen, onClose, order = null, onSuccess = () => {} }) => {
  const isEditing = !!order;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(orderSchema),
    defaultValues: { products: '', status: '' }
  });

  const [createOrder, { isLoading: isCreating }] = useCreateOrderMutation();
  const [updateOrder, { isLoading: isUpdating }] = useUpdateOrderMutation();

  useEffect(() => {
    if (isOpen) {
      if (isEditing && order) {
        reset({
          products: order.products
            ?.map(item => `${item.product?._id || item.product}:${item.quantity}`)
            .join(",") || '',
          status: order.status || '',
        });
      } else {
        reset({ products: '', status: '' });
      }
    }
  }, [isOpen, isEditing, order, reset]);

  const onSubmit = async (data) => {
    try {
      // Convert products string to array of { product, quantity }
      const products = data.products
        .split(",")
        .map(pair => {
          const [product, quantity] = pair.split(":");
          return { product: product.trim(), quantity: Number(quantity) || 1 };
        })
        .filter(item => item.product);
      const payload = { products, status: data.status };
      if (isEditing) {
        await updateOrder({ id: order._id, ...payload }).unwrap();
      } else {
        await createOrder(payload).unwrap();
      }
      onSuccess();
      handleClose();
    } catch (error) {
      console.error("Order form error:", error);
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
          <DialogTitle>{isEditing ? "Edit Order" : "Add Order"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="products">Products (format: productId:qty,productId2:qty2)</Label>
            <Input
              id="products"
              {...register("products")}
              disabled={isLoading}
            />
            {errors.products && <p className="text-sm text-red-500">{errors.products.message}</p>}
          </div>
          <div>
            <Label htmlFor="status">Status</Label>
            <Input id="status" {...register("status")} disabled={isLoading} />
            {errors.status && <p className="text-sm text-red-500">{errors.status.message}</p>}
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

export default OrderFormModal;