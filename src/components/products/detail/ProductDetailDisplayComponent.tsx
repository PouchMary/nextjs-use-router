
import { ProductResponse } from "../productCardComponet";

export default async function ProductDetailDisplayComponent({
    product
}:{
    product: Promise <ProductResponse>
}) {
    const { title } = await product;
  return (
    <div>
      {title}
    </div>
  )
}
