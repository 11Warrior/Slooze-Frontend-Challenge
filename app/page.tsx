import React from 'react'
import Products from '../components/Products/Products'
import { redirect } from 'next/dist/server/api-utils'

const page = () => {
  return (
    <section className='w-full min-h-screen'>

      <Products />
    </section>
  )
}

export default page