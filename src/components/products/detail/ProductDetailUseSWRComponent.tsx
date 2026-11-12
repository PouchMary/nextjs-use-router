"use client"

import useSWR from 'swr'
import { ProductDetailDisplayComponent } from '../productCardComponet'
import { ProductResponse } from '../productCardComponet'

const fetcher = (...args:ProductIdType[]) => fetch(...args).then(res => res.json())

type ProductIdType ={
    proId: number
}



export default function ProductDetailUseSWRComponent(
    {proId}:ProductIdType
) {
const { data, error, isLoading } = useSWR(`/api/products ${proId}`, fetcher)

  if (error) return <div>failed to load</div>
  if (isLoading) return <div>loading...</div>

  return (
    
      <ProductDetailUseSWRComponent images={data.images} title={data.title} description ={data.description} price={data.price}/>
    
  )
}

