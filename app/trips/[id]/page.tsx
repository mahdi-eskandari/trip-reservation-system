// import CheckOut from '@/components/checkout';
import React from 'react'




interface PageProps {
  params: Promise<{
    id: string; // or slug: string (matching your folder name [id] or [slug])
  }>;
}

export default async function page({ params }: PageProps) {
const {id} = await params

  return (
    <section className=''>


{/* <CheckOut /> */}
    </section>
  )
}
