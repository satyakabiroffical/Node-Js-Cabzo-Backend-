'use client'

import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import { useCreateDriverMutation, useUpdateDriverMutation } from '@/lib/api'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import noImage from '@/assets/images/default.png'

const DriverForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const imageRef = useRef()
  const rcImageRef = useRef()
  const dlImageRef = useRef()
  const aadharFrontRef = useRef()
  const aadharBackRef = useRef()
  const panImageRef = useRef()
  const [loading, setLoading] = useState(false)

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      image: '',
      rcImage: '',
      dlImage: '',
      aadharFront: '',
      aadharBack: '',
      panImage: '',
      aadharNumber: '',
      panNumber: '',
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        name: currentData?.name || '',
        phone: currentData?.phone || '',
        email: currentData?.email || '',
        image: currentData?.image || '',
        rcImage: currentData?.RcImage || '',
        dlImage: currentData?.DLImage || '',
        aadharFront: currentData?.aadharImageFront || '',
        aadharBack: currentData?.aadharImageBack || '',
        panImage: currentData?.PANImage || '',
        aadharNumber: currentData?.aadharNumber || '',
        panNumber: currentData?.panNumber || '',
      })
    } else {
      reset({
        name: '',
        phone: '',
        email: '',
        image: '',
        rcImage: '',
        dlImage: '',
        aadharFront: '',
        aadharBack: '',
        panImage: '',
        aadharNumber: '',
        panNumber: '',
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createDriver] = useCreateDriverMutation()
  const [updateDriver] = useUpdateDriverMutation()

  const onSubmit = async (data) => {
    const formData = new FormData()
    for (const key in data) {
      if (key === 'image' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'rcImage' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'dlImage' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'aadharFront' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'aadharBack' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'panImage' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (
        key !== 'image' &&
        key !== 'rcImage' &&
        key !== 'dlImage' &&
        key !== 'aadharFront' &&
        key !== 'aadharBack' &&
        key !== 'panImage' &&
        data[key] !== null &&
        data[key] !== undefined
      ) {
        formData.append(key, data[key])
      }
    }
    if (isUpdate) {
      setLoading(true)

      try {
        const res = await updateDriver({ data: formData, driverId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            name: '',
            image: '',
            phone: '',
            email: '',
            rcImage: '',
            dlImage: '',
            aadharFront: '',
            aadharBack: '',
            panImage: '',
            aadharNumber: '',
            panNumber: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'driver update error')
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
        const res = await createDriver(formData).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            name: '',
            image: '',
            phone: '',
            email: '',
            rcImage: '',
            dlImage: '',
            aadharFront: '',
            aadharBack: '',
            panImage: '',
            aadharNumber: '',
            panNumber: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'driver create error')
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

  const onChangercImage = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('rcImage', files[0])
    }
  }

  const handlercImageChange = () => {
    rcImageRef.current.click()
  }

  const onChangedlImage = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('dlImage', files[0])
    }
  }

  const handledlImageChange = () => {
    dlImageRef.current.click()
  }

  const onChangeaadharFront = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('aadharFront', files[0])
    }
  }

  const handleaadharFrontChange = () => {
    aadharFrontRef.current.click()
  }

  const onChangeaadharBack = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('aadharBack', files[0])
    }
  }

  const handleaadharBackChange = () => {
    aadharBackRef.current.click()
  }

  const onChangepanImage = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('panImage', files[0])
    }
  }

  const handlepanImageChange = () => {
    panImageRef.current.click()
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
            <TextFormInput name="name" required type="text" label="Name*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="phone" required type="number" label="Phone*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="email" required type="email" label="Email*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="aadharNumber" required type="number" label="Aadhar Number*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="panNumber" required type="text" label="PAN Number*" control={control} />
          </Col>
          <Col md={12}>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('image') instanceof File
                    ? URL.createObjectURL(watch('image'))
                    : watch('image') === ''
                      ? avatar1
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('image')}`
                }
                alt="avatar"
                className="avatar-xl rounded-circle border border-light border-3"
              />
              <input type="file" className="form-control" ref={imageRef} onChange={onChangeImage} accept="image/png, image/jpeg" hidden />
              <Button onClick={handleImageChange}>Upload Image</Button>
            </div>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('rcImage') instanceof File
                    ? URL.createObjectURL(watch('rcImage'))
                    : watch('rcImage') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('rcImage')}`
                }
                alt="avatar"
                className="w-100 h-auto rounded-md border border-light border-3"
              />
              <input type="file" className="form-control" ref={rcImageRef} onChange={onChangercImage} accept="image/png, image/jpeg" hidden />
              <Button onClick={handlercImageChange}>Upload RC</Button>
            </div>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('dlImage') instanceof File
                    ? URL.createObjectURL(watch('dlImage'))
                    : watch('dlImage') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('dlImage')}`
                }
                alt="avatar"
                className="w-100 h-auto rounded-md border border-light border-3"
              />
              <input type="file" className="form-control" ref={dlImageRef} onChange={onChangedlImage} accept="image/png, image/jpeg" hidden />
              <Button onClick={handledlImageChange}>Upload DL</Button>
            </div>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('aadharFront') instanceof File
                    ? URL.createObjectURL(watch('aadharFront'))
                    : watch('aadharFront') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('aadharFront')}`
                }
                alt="avatar"
                className="w-100 h-auto rounded-md border border-light border-3"
              />
              <input type="file" className="form-control" ref={aadharFrontRef} onChange={onChangeaadharFront} accept="image/png, image/jpeg" hidden />
              <Button onClick={handleaadharFrontChange}>Upload Aadhar Front</Button>
            </div>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('aadharBack') instanceof File
                    ? URL.createObjectURL(watch('aadharBack'))
                    : watch('aadharBack') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('aadharBack')}`
                }
                alt="avatar"
                className="w-100 h-auto rounded-md border border-light border-3"
              />
              <input type="file" className="form-control" ref={aadharBackRef} onChange={onChangeaadharBack} accept="image/png, image/jpeg" hidden />
              <Button onClick={handleaadharBackChange}>Upload Aadhar Back</Button>
            </div>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('panImage') instanceof File
                    ? URL.createObjectURL(watch('panImage'))
                    : watch('panImage') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('panImage')}`
                }
                alt="avatar"
                className=" w-100 h-auto rounded-md border border-light border-3"
              />
              <input type="file" className="form-control" ref={panImageRef} onChange={onChangepanImage} accept="image/png, image/jpeg" hidden />
              <Button onClick={handlepanImageChange}>Upload PAN</Button>
            </div>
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

export default DriverForm
