import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import {
  Button,
  CurrencyFormField,
  Form,
  Input,
  SelectFormField,
  TextAreaFormField,
  TextFormField,
  toast,
} from '@setia/ui'
import PageHeading from '@/components/PageHeading'
import { AddCalendarProductForm } from '../Store/AddCalendarProductForm'
import { AddFundraisingProductForm } from '../Store/AddFundraisingProductForm'
import { AddPayPerViewContentForm } from '../Store/AddPayPerViewContentForm'
import { ProductType } from '@/queries/generated/graphql'
import CalendarForm from '@/features/products/components/CalendarForm'
import { productFormSchema } from '../../features/products/constants'
import ExclusiveContentForm from '@/features/products/components/ExclusiveContentForm'
import FundraisingForm from '@/features/products/components/FundraisingForm'
import ProductForm from '@/features/products/components/ProductForm'
import useProductForm from '@/features/products/hooks/useProductForm'
import { Link, useNavigate } from 'react-router-dom'
import { useApolloClient } from '@apollo/client'
import ProductFormActions from '@/features/products/components/ProductFormActions'

export default function AddProductPage() {
  const navigate = useNavigate()
  const client = useApolloClient()
  const { form, handleSaveAndPublish, handleSaveAsDraft } = useProductForm({
    formType: 'create',
    onSuccess: () => {
      navigate('/store')
      toast({
        title: 'Product created successfully',
        description: 'Your product has been created successfully',
      })
      client.refetchQueries({ include: ['storeDetails'] })
    },
    onError: (error) => {
      toast({
        title: 'Error creating product',
        description: error.message,
      })
    },
  })

  return (
    <div className="bg-black-50 rounded-3xl h-full p-6">
      <div className="text-black flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <PageHeading
            title="Add Product"
            breadcrumbs={[
              { name: 'Product Listing', href: '/store' },
              { name: 'Add Product' },
            ]}
          />
          <ProductFormActions
            handleSaveAndPublish={handleSaveAndPublish}
            handleSaveAsDraft={handleSaveAsDraft}
            form={form}
          />
        </div>

        <ProductForm form={form} formType="create" />
      </div>
    </div>
  )
}
