'use client'

import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import { useCreateVehicleMutation, useGetDriverQuery, useGetVehicleCategoryQuery, useUpdateVehicleMutation } from '@/lib/api'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import noImage from '@/assets/images/default.png'
import useDebounce from '@/utils/useDebounce'

const VehicleForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const vehicleRef = useRef()
  const vehicleNoRef = useRef()
  const vehicleInsuranceRef = useRef()
  const [loading, setLoading] = useState(false)

  const [searchDriver, setSearchDriver] = useState('')
  const debounceSearchDriver = useDebounce(searchDriver, 500)

  const [searchCategory, setSearchCategory] = useState('')
  const debounceSearchCategory = useDebounce(searchCategory, 500)

  const { data: categoryData } = useGetVehicleCategoryQuery({ page: 1, search: debounceSearchCategory, disable: false })

  const { data: driverData } = useGetDriverQuery({ page: 1, search: debounceSearchDriver, disable: false })

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      vehicleName: '',
      vehicleNumber: '',
      vehicleColor: '',
      vehicleType: '',
      vehicleStatus: '',
      vehicleImage: '',
      vehicleModel: '',
      vehicleCapacity: '',
      driverId: '',
      vehicleYear: '',
      vehicleNumberImage: '',
      vehicleInsuraneImage: '',
      // location: '',
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        vehicleName: currentData?.vehicleName || '',
        vehicleNumber: currentData?.vehicleNumber || '',
        vehicleColor: currentData?.vehicleColor || '',
        vehicleType: currentData?.vehicleType?._id || '',
        vehicleStatus: currentData?.vehicleStatus || '',
        vehicleImage: currentData?.vehicleImage || '',
        vehicleModel: currentData?.vehicleModel || '',
        vehicleCapacity: currentData?.vehicleCapacity || '',
        driverId: currentData?.driverId?._id || '',
        vehicleYear: currentData?.vehicleYear || '',
        vehicleNumberImage: currentData?.vehicleNumberImage || '',
        vehicleInsuraneImage: currentData?.vehicleInsuraneImage || '',
        // location: currentData?.location || '',
      })
    } else {
      reset({
        vehicleName: '',
        vehicleNumber: '',
        vehicleColor: '',
        vehicleType: '',
        vehicleStatus: '',
        vehicleImage: '',
        vehicleModel: '',
        vehicleCapacity: '',
        driverId: '',
        vehicleYear: '',
        vehicleNumberImage: '',
        vehicleInsuraneImage: '',
        // location: '',
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createVehicle] = useCreateVehicleMutation()
  const [updateVehicle] = useUpdateVehicleMutation()

  const onSubmit = async (data) => {
    const formData = new FormData()
    for (const key in data) {
      if (key === 'vehicleImage' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'vehicleNumberImage' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (key === 'vehicleInsuraneImage' && data[key] instanceof File) {
        formData.append(key, data[key])
      } else if (
        key !== 'vehicleImage' &&
        key !== 'vehicleNumberImage' &&
        key !== 'vehicleInsuraneImage' &&
        data[key] !== null &&
        data[key] !== undefined
      ) {
        formData.append(key, data[key])
      }
    }
    if (isUpdate) {
      setLoading(true)

      try {
        const res = await updateVehicle({ data: formData, vehicleId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            vehicleName: '',
            vehicleNumber: '',
            vehicleColor: '',
            vehicleType: '',
            vehicleStatus: '',
            vehicleImage: '',
            vehicleModel: '',
            vehicleCapacity: '',
            driverId: '',
            vehicleYear: '',
            vehicleNumberImage: '',
            vehicleInsuraneImage: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'vehicle update error')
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
        const res = await createVehicle(formData).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            vehicleName: '',
            vehicleNumber: '',
            vehicleColor: '',
            vehicleType: '',
            vehicleStatus: '',
            vehicleImage: '',
            vehicleModel: '',
            vehicleCapacity: '',
            driverId: '',
            vehicleYear: '',
            vehicleNumberImage: '',
            vehicleInsuraneImage: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'vehicle create error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    }
  }

  const onChangeVehicle = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('vehicleImage', files[0])
    }
  }

  const handleVehicleChange = () => {
    vehicleRef.current.click()
  }

  const onChangeVehicleNo = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('vehicleNumberImage', files[0])
    }
  }

  const handleVehicleNoChange = () => {
    vehicleNoRef.current.click()
  }

  const onChangeVehicleInsurance = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('vehicleInsuraneImage', files[0])
    }
  }

  const handleVehicleInsuranceChange = () => {
    vehicleInsuranceRef.current.click()
  }

  return (
    <Modal show={isTrue} onHide={toggle} className="fade" scrollable centered>
      <ModalHeader>
        <h5 className="modal-title" id="exampleModalCenteredScrollableTitle">
          {isUpdate ? 'Edit' : 'Create'} Vehicle
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <TextFormInput name="vehicleName" required type="text" label="Vehicle Name*" control={control} />
          </Col>

          <Col md={12}>
            <TextFormInput name="vehicleModel" required type="text" label="Vehicle Model*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="vehicleNumber" required type="text" label="Vehicle Number*" control={control} />
          </Col>
          <Col md={12}>
            <div>
              <FormLabel htmlFor="vehicleType-select">Search and Select Vehicle Type</FormLabel>
              <input
                type="search"
                className="form-control mb-2"
                placeholder="Search vehicle types..."
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
              />
              <Controller
                name="vehicleType"
                control={control}
                render={({ field }) => (
                  <FormSelect id="vehicleType-select" {...field}>
                    {categoryData?.data &&
                    categoryData.data.filter((category) => (category?.name || '').toLowerCase().includes(searchCategory.toLowerCase())).length > 0 ? (
                      categoryData.data
                        .filter((category) => (category?.name || '').toLowerCase().includes(searchCategory.toLowerCase()))
                        .map((category) => (
                          <option key={category?._id} value={category?._id}>
                            {category?.name || 'No Name'}
                          </option>
                        ))
                    ) : (
                      <option value="">No Vehicle Type Available</option>
                    )}
                  </FormSelect>
                )}
              />
            </div>
          </Col>
          <Col md={12}>
            <div>
              <FormLabel htmlFor="driverId-select">Search and Select Driver</FormLabel>
              <input
                type="search"
                className="form-control mb-2"
                placeholder="Search driver..."
                value={searchDriver}
                onChange={(e) => setSearchDriver(e.target.value)}
              />
              <Controller
                name="driverId"
                control={control}
                render={({ field }) => (
                  <FormSelect id="driverId-select" {...field}>
                    {driverData?.data &&
                    driverData.data.filter((driver) => (driver?.name || '').toLowerCase().includes(searchCategory.toLowerCase())).length > 0 ? (
                      driverData?.data
                        .filter((driver) => (driver?.name || '').toLowerCase().includes(searchCategory.toLowerCase()))
                        .map((driver) => (
                          <option key={driver?._id} value={driver?._id}>
                            {driver?.name || 'No Name'}
                          </option>
                        ))
                    ) : (
                      <option value="">No Driver Available</option>
                    )}
                  </FormSelect>
                )}
              />
            </div>
          </Col>
          <Col md={6}>
            <TextFormInput name="vehicleColor" required type="text" label="Vehicle Color*" control={control} />
          </Col>
          <Col md={6}>
            <TextFormInput name="vehicleCapacity" required type="number" label="Vehicle Capacity*" control={control} />
          </Col>
          <Col md={6}>
            <div>
              <FormLabel htmlFor="vehicleStatus-select">Select Vehicle Status</FormLabel>
              <Controller
                name="vehicleStatus"
                control={control}
                render={({ field }) => (
                  <FormSelect id="vehicleStatus-select" {...field}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Maintenance">Maintenance</option>
                  </FormSelect>
                )}
              />
            </div>
          </Col>
          <Col md={6}>
            <TextFormInput name="vehicleYear" required type="text" label="Vehicle Year*" control={control} />
          </Col>
          <Col md={12}>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('vehicleImage') instanceof File
                    ? URL.createObjectURL(watch('vehicleImage'))
                    : watch('vehicleImage') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('vehicleImage')}`
                }
                alt="avatar"
                className="w-100 h-auto rounded-md border border-light border-3"
              />
              <input type="file" className="form-control" ref={vehicleRef} onChange={onChangeVehicle} accept="image/png, image/jpeg" hidden />
              <Button onClick={handleVehicleChange}>Upload Vehicle Image</Button>
            </div>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('vehicleNumberImage') instanceof File
                    ? URL.createObjectURL(watch('vehicleNumberImage'))
                    : watch('vehicleNumberImage') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('vehicleNumberImage')}`
                }
                alt="avatar"
                className="w-100 h-auto rounded-md border border-light border-3"
              />
              <input type="file" className="form-control" ref={vehicleNoRef} onChange={onChangeVehicleNo} accept="image/png, image/jpeg" hidden />
              <Button onClick={handleVehicleNoChange}>Upload Vehicle No.</Button>
            </div>
            <div className="d-flex flex-column align-items-center gap-2 mb-2">
              <Image
                width={100}
                height={100}
                src={
                  watch('vehicleInsuraneImage') instanceof File
                    ? URL.createObjectURL(watch('vehicleInsuraneImage'))
                    : watch('vehicleInsuraneImage') === ''
                      ? noImage
                      : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('vehicleInsuraneImage')}`
                }
                alt="avatar"
                className="w-100 h-auto rounded-md border border-light border-3"
              />
              <input
                type="file"
                className="form-control"
                ref={vehicleInsuranceRef}
                onChange={onChangeVehicleInsurance}
                accept="image/png, image/jpeg"
                hidden
              />
              <Button onClick={handleVehicleInsuranceChange}>Upload Vehicle Insurance</Button>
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

export default VehicleForm
