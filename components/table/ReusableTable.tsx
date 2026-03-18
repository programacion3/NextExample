"use client";

import React, { Key } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/table"
import styles from "./ProductsTable.module.css";

type Column<T> = {
  key: keyof T | string;
  label: string;
};

type ReusableTableProps<T extends { id: Key }> = {
  columns: Column<T>[];
  rows: T[];
  ariaLabel?: string;
  renderCell?: (row: T, columnKey: keyof T | string) => React.ReactNode;
  emptyContent?: string;
};

export function ReusableTable<T extends { id: Key }>({
  columns,
  rows,
  ariaLabel = "Tabla reusable",
  renderCell,
  emptyContent = "Sin datos",
}: ReusableTableProps<T>) {
  return (
    <Table aria-label={ariaLabel} 
    isVirtualized
    shadow="lg"
    removeWrapper   isHeaderSticky 
    maxTableHeight={500}
    rowHeight={40}>
      <TableHeader columns={columns}>
        {(column) => (
          <TableColumn key={String(column.key)}>{column.label}</TableColumn>
        )}
      </TableHeader>

      <TableBody items={rows} emptyContent={emptyContent}>
        {(row) => (
          <TableRow key={row.id}>
            {(columnKey) => (
              <TableCell>
                {renderCell
                  ? renderCell(row, columnKey)
                  : String(row[columnKey as keyof T] ?? "")}
              </TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}