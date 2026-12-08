"use client"

import { createColumnHelper } from "@tanstack/react-table"

import Image from "next/image"
import { DataTableFeatures } from "./data-table-feature"

// This type is used to define the shape of our data.

export type ProductTableType = {
  sku: string,
  title: string,
  price: number,
  category: string,
  images: string[],
  stock: number
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, ProductTableType>()

export const columns = columnHelper.columns([
  columnHelper.accessor("sku", {
    header: "SKU",
  }),
  columnHelper.accessor("images", {
    header: "Image",
    cell: ({row})=> {

      const [imageOne]:string[] = row.getValue('images');
      return <Image
        src={imageOne}
        width={100}
        height={100}
        alt="productImage"
      />
    }
  }),
  columnHelper.accessor("title", {
    header: "Name",
  }),
  columnHelper.accessor("price", {
    header: () => <div className="text-right">Price</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("price"))
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)

      return <div className="text-right font-medium">{formatted}</div>
    },
  }),
  columnHelper.accessor("category", {
    header: "Category",
  }),
  columnHelper.accessor("stock", {
    header: "StockQuantity",
  }),
])
