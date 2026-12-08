import { columns, type ProductTableType } from "./columns"
import { DataTable } from "./data-table"
import { DUMMYJSON_BASE_URL } from "@/lib/dummyjson"

interface ProductResponse {
  products: ProductTableType[];
}

async function getData(): Promise<ProductResponse> {
  const response = await fetch(`${DUMMYJSON_BASE_URL}/products?limit=0`);
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return (await response.json()) as ProductResponse;
}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data.products} />
    </div>
  )
}
