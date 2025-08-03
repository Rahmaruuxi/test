// src/views/orders/columns.jsx
import React from "react";
import { Button } from "@/components/ui/button";
import { SquarePen, Trash2 } from "lucide-react";

export const createOrderColumns = (onEdit, onDelete) => [
  {
    accessorKey: "user",
    header: "User",
    cell: ({ row }) => (
      <span>
        {row.original.user?.name || row.original.user?.email || "N/A"}
      </span>
    ),
  },
  {
    accessorKey: "products",
    header: "Products",
    cell: ({ row }) =>
      row.original.products
        ?.map(
          (item) =>
            `${item.product?.name || "Unknown"} (x${item.quantity})`
        )
        .join(", ") || "—",
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: ({ row }) => {
      // Calculate total from products
      const total = row.original.products?.reduce((sum, item) => {
        const price = item.product?.price || 0;
        const quantity = item.quantity || 0;
        return sum + (price * quantity);
      }, 0);
      
      return (
        <span className="font-semibold text-green-600">
          ${total ? total.toFixed(2) : "0.00"}
        </span>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <span>{row.original.status || "—"}</span>,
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
          title="Edit Order"
        >
          <SquarePen className="h-4 w-4 text-green-500" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete && onDelete(row.original)}
          className="h-8 w-8 p-0"
          title="Delete Order"
        >
          <Trash2 className="h-4 w-4 text-red-500" />
        </Button>
      </div>
    ),
  },
];