


export default async function ProductIdDetailPage({
    params
}:{
    params: Promise<{productId: number}>
}) {
    const {productId} = await params;
  return (
    <div>
      productId: {productId}
    </div>
  )
}
