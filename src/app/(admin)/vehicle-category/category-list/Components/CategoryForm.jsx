'use client'

import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import { useCreateVehicleCategoryMutation, useUpdateVehicleCategoryMutation } from '@/lib/api'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'

import noImage from '@/assets/images/default.png'

const CategoryForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const imageRef = useRef()
  const [loading, setLoading] = useState(false)

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      name: '',
      baseFare: '',
      image: '',
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        name: currentData?.name || '',
        baseFare: currentData?.baseFare || '',
        image: currentData?.image || '',
      })
    } else {
      reset({
        name: '',
        baseFare: '',
        image: '',
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createCategory] = useCreateVehicleCategoryMutation()
  const [updateCategory] = useUpdateVehicleCategoryMutation()

  const onSubmit = async (data) => {
    const formData = new FormData()
    for (const key in data) {
      if (key === 'image' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key])
      }
    }
    if (isUpdate) {
      setLoading(true)

      try {
        const res = await updateCategory({ data: formData, categoryId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({ name: '', image: '', baseFare: '' })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'category update error')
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
        const res = await createCategory(formData).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({ name: '', image: '' })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'category create error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    }
  }

  const onChangeImage = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('image', files[0])
    }
  }

  const handleImageChange = () => {
    imageRef.current.click()
  }

  return (
    <Modal show={isTrue} onHide={toggle} className="fade" scrollable centered>
      <ModalHeader>
        <h5 className="modal-title" id="exampleModalCenteredScrollableTitle">
          {isUpdate ? 'Edit' : 'Create'} Category
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('image') instanceof File
                    ? URL.createObjectURL(watch('image'))
                    : watch('image') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('image')}`
                }
                alt="avatar"
                className="avatar-xl rounded-circle border border-light border-3"
              />
              <input type="file" className="form-control" ref={imageRef} onChange={onChangeImage} accept="image/png, image/jpeg" hidden />
              <Button onClick={handleImageChange}>Upload Image</Button>
            </div>
          </Col>
          <Col md={12}>
            <TextFormInput name="name" required type="text" label="Name*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="baseFare" required type="number" label="Base Fare*" control={control} />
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

export default CategoryForm
