// src/views/orderItems/columns.jsx
import React from "react";
import { Button } from "@/components/ui/button";
import { SquarePen, Trash2 } from "lucide-react";

export const createOrderItemColumns = (onEdit, onDelete) => [
  {
    accessorKey: "order",
    header: "Order",
    cell: ({ row }) => (
      <span>
        {row.original.order?._id || row.original.order || "N/A"}
      </span>
    ),
  },
  {
    accessorKey: "product",
    header: "Product",
    cell: ({ row }) => (
      <span>
        {row.original.product?.name || row.original.product || "N/A"}
      </span>
    ),
  },
  {
    accessorKey: "quantity",
    header: "Quantity",
    cell: ({ row }) => <span>{row.original.quantity || "—"}</span>,
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => <span>${row.original.price || "—"}</span>,
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: ({ row }) => {
      const quantity = row.original.quantity || 0;
      const price = row.original.price || 0;
      const total = quantity * price;
      return <span>${total.toFixed(2)}</span>;
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onEdit && onEdit(row.original)}
          className="h-8 w-8 p-0"
          title="Edit Order Item"
        >
          <SquarePen className="h-4 w-4 text-green-500" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete && onDelete(row.original)}
          className="h-8 w-8 p-0"
          title="Delete Order Item"
        >
          <Trash2 className="h-4 w-4 text-red-500" />
        </Button>
      </div>
    ),
  },
]; 