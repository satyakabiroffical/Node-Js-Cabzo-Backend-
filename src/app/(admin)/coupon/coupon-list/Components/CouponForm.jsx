'use client'

import ChoicesFormInput from '@/components/form/ChoicesFormInput'
import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import { useCreateCouponMutation, useUpdateCouponMutation } from '@/lib/api'
import React, { useEffect, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const CouponForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const [loading, setLoading] = useState(false)

  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      code: '',
      discountInPercentage: '',
      maxDiscountAmount: '',
      startDate: '',
      expiryDate: '',
      description: '',
      flatDiscountAmount: '',
      minAmount: '',
      disabled: false,
      // cityId: '',
      allowedTimes: '',
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        code: currentData?.code || '',
        discountInPercentage: currentData?.discountInPercentage || '',
        maxDiscountAmount: currentData?.maxDiscountAmount || '',
        startDate: currentData?.startDate ? new Date(currentData?.startDate) : '',
        expiryDate: currentData?.expiryDate ? new Date(currentData?.expiryDate) : '',
        description: currentData?.description || '',
        flatDiscountAmount: currentData?.flatDiscountAmount || '',
        minAmount: currentData?.minAmount || '',
        disabled: currentData?.disabled || false,
        // cityId: currentData?.category,
        allowedTimes: currentData?.allowedTimes || '',
      })
    } else {
      reset({
        code: '',
        discountInPercentage: '',
        maxDiscountAmount: '',
        startDate: '',
        expiryDate: '',
        description: '',
        flatDiscountAmount: '',
        minAmount: '',
        disabled: false,
        // cityId: '',
        allowedTimes: '',
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createCoupon] = useCreateCouponMutation()
  const [updateCoupon] = useUpdateCouponMutation()

  const onSubmit = async (data) => {
    if (isUpdate) {
      setLoading(true)
      try {
        const res = await updateCoupon({ data: data, couponId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            code: '',
            discountInPercentage: '',
            maxDiscountAmount: '',
            startDate: '',
            expiryDate: '',
            description: '',
            flatDiscountAmount: '',
            minAmount: '',
            disabled: false,
            // cityId: '',
            allowedTimes: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'coupon update error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    } else {
      setLoading(true)
      try {
        const res = await createCoupon(data).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            code: '',
            discountInPercentage: '',
            maxDiscountAmount: '',
            startDate: '',
            expiryDate: '',
            description: '',
            flatDiscountAmount: '',
            minAmount: '',
            disabled: false,
            // cityId: '',
            allowedTimes: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'coupon create error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]
  const startDateValue = watch('startDate')
  const nextDay = startDateValue ? new Date(startDateValue).toISOString().split('T')[0] : today

  return (
    <Modal show={isTrue} onHide={toggle} className="fade" scrollable centered>
      <ModalHeader>
        <h5 className="modal-title" id="exampleModalCenteredScrollableTitle">
          {isUpdate ? 'Edit' : 'Create'} Coupon
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <TextFormInput name="code" required type="text" label="Coupon Code*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="discountInPercentage" required type="number" label="Discount In Percentage*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="flatDiscountAmount" required type="number" label="Flat Discount Amount*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="minAmount" required type="number" label="Min Discount Amount*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="maxDiscountAmount" required type="number" label="Max Discount Amount*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="allowedTimes" required type="number" label="No. of Allowed Times*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="startDate" required type="date" label="Start Date*" control={control} min={today} />
          </Col>
          <Col md={12}>
            <TextFormInput
              name="expiryDate"
              required
              type="date"
              label="Expiry Date*"
              disabled={watch('startDate') === '' ? true : false}
              min={watch('startDate') || nextDay}
              control={control}
            />
          </Col>
          <Col md={12}>
            <TextAreaFormInput name="description" required label="Description*" control={control} rows={5} />
          </Col>
          <ModalFooter>
            <Button type="button" variant="secondary" onClick={toggle}>
              Close
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              Save
            </Button>
          </ModalFooter>
        </form>
      </ModalBody>
    </Modal>
  )
}

export default CouponForm
