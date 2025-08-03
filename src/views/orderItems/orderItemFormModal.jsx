// src/views/orderItems/orderItemFormModal.jsx
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { orderItemSchema } from "./schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useCreateOrderItemMutation, useUpdateOrderItemMutation } from "@/redux/api/orderItemApi";

const OrderItemFormModal = ({ isOpen, onClose, orderItem = null, onSuccess = () => {} }) => {
  const isEditing = !!orderItem;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(orderItemSchema),
    defaultValues: { order: '', product: '', quantity: '', price: '' }
  });

  const [createOrderItem, { isLoading: isCreating }] = useCreateOrderItemMutation();
  const [updateOrderItem, { isLoading: isUpdating }] = useUpdateOrderItemMutation();

  useEffect(() => {
    if (isOpen) {
      if (isEditing && orderItem) {
        reset({
          order: orderItem.order?._id || orderItem.order || '',
          product: orderItem.product?._id || orderItem.product || '',
          quantity: orderItem.quantity || '',
          price: orderItem.price || '',
        });
      } else {
        reset({ order: '', product: '', quantity: '', price: '' });
      }
    }
  }, [isOpen, isEditing, orderItem, reset]);

  const onSubmit = async (data) => {
    try {
      const payload = {
        order: data.order,
        product: data.product,
        quantity: Number(data.quantity),
        price: Number(data.price),
      };
      
      if (isEditing) {
        await updateOrderItem({ id: orderItem._id, ...payload }).unwrap();
      } else {
        await createOrderItem(payload).unwrap();
      }
      onSuccess();
      handleClose();
    } catch (error) {
      console.error("Order item form error:", error);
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
          <DialogTitle>{isEditing ? "Edit Order Item" : "Add Order Item"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="order">Order ID</Label>
            <Input
              id="order"
              {...register("order")}
              disabled={isLoading}
              placeholder="Enter order ID"
            />
            {errors.order && <p className="text-sm text-red-500">{errors.order.message}</p>}
          </div>
          <div>
            <Label htmlFor="product">Product ID</Label>
            <Input
              id="product"
              {...register("product")}
              disabled={isLoading}
              placeholder="Enter product ID"
            />
            {errors.product && <p className="text-sm text-red-500">{errors.product.message}</p>}
          </div>
          <div>
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              {...register("quantity")}
              disabled={isLoading}
              placeholder="Enter quantity"
            />
            {errors.quantity && <p className="text-sm text-red-500">{errors.quantity.message}</p>}
          </div>
          <div>
            <Label htmlFor="price">Price</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              {...register("price")}
              disabled={isLoading}
              placeholder="Enter price"
            />
            {errors.price && <p className="text-sm text-red-500">{errors.price.message}</p>}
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

export default OrderItemFormModal; 