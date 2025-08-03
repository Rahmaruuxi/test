// src/views/categories/columns.jsx
import React from "react";
import { Button } from "@/components/ui/button";
import { SquarePen, Trash2 } from "lucide-react";

export const createCategoryColumns = (onEdit, onDelete) => [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <span>{row.original.name}</span>,
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => <span>{row.original.description || "—"}</span>,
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
          title="Edit Category"
        >
          <SquarePen className="h-4 w-4 text-green-500" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete && onDelete(row.original)}
          className="h-8 w-8 p-0"
          title="Delete Category"
        >
          <Trash2 className="h-4 w-4 text-red-500" />
        </Button>
      </div>
    ),
  },
];