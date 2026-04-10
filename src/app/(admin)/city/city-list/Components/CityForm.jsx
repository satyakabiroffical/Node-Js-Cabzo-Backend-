'use client'

import TextFormInput from '@/components/form/TextFormInput'
import { useCreateCityMutation, useUpdateCityMutation } from '@/lib/api'
import React, { useEffect, useState } from 'react'
import { Button, Col, FormLabel, FormSelect, Modal, ModalBody, ModalFooter, ModalHeader } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const CityForm = ({ currentData, isUpdate, isTrue, toggle }) => {
  const [loading, setLoading] = useState(false)

  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      name: '',
      state: '',
      country: '',
      longitude: '',
      latitude: '',
      radius: '',
    },
  })

  useEffect(() => {
    if (isUpdate && currentData) {
      reset({
        name: currentData?.name || '',
        state: currentData?.state || '',
        country: currentData?.country || '',
        longitude: currentData?.location?.coordinates?.at(0) || '',
        latitude: currentData?.location?.coordinates?.at(1) || '',
        radius: currentData?.radius || '',
      })
    } else {
      reset({
        name: '',
        state: '',
        country: '',
        longitude: '',
        latitude: '',
        radius: '',
      })
    }
  }, [currentData, isUpdate, reset, isTrue])

  const [createCity] = useCreateCityMutation()
  const [updateCity] = useUpdateCityMutation()

  const onSubmit = async (data) => {
    const payload = {
      name: data.name,
      state: data.state,
      country: data.country,
      location: {
        type: 'Point',
        coordinates: [Number(data.longitude), Number(data.latitude)],
      },
      radius: Number(data.radius),
    }
    if (isUpdate) {
      setLoading(true)
      try {
        const res = await updateCity({ data: payload, cityId: currentData?._id }).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            name: '',
            state: '',
            country: '',
            longitude: '',
            latitude: '',
            radius: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'city update error')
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
        const res = await createCity(payload).unwrap()
        if (res?.success) {
          toast.success(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
          toggle()
          reset({
            name: '',
            state: '',
            country: '',
            longitude: '',
            latitude: '',
            radius: '',
          })
        } else {
          toast.error(res?.message, {
            position: 'top-right',
            autoClose: 5000,
            closeButton: false,
          })
        }
      } catch (error) {
        console.log(error, 'city create error')
        toast.error(error?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
      setLoading(false)
    }
  }

  return (
    <Modal show={isTrue} onHide={toggle} className="fade" scrollable centered>
      <ModalHeader>
        <h5 className="modal-title" id="exampleModalCenteredScrollableTitle">
          {isUpdate ? 'Edit' : 'Create'} City
        </h5>
        <button type="button" className="btn-close" onClick={toggle} />
      </ModalHeader>
      <ModalBody>
        <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
          <Col md={12}>
            <TextFormInput name="name" required type="text" label="City*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="state" required type="text" label="State*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="country" required type="text" label="Country*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="longitude" required type="number" label="Longitude*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="latitude" required type="number" label="Latitude*" control={control} />
          </Col>
          <Col md={12}>
            <TextFormInput name="radius" required type="number" label="Radius ( KM )*" control={control} />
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

export default CityForm
