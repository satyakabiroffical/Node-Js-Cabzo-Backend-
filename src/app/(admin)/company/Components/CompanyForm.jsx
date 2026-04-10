'use client'

import React, { useEffect, useRef, useState } from 'react'
import ChoicesFormInput from '@/components/form/ChoicesFormInput'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Button, Card, CardBody, CardHeader, CardTitle, Col, FormLabel, FormSelect, Row, Spinner } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import { useGetCompanyQuery, useUpdateCompanyMutation } from '@/lib/api'
import ReactQuill from 'react-quill'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'

// styles
import 'react-quill/dist/quill.snow.css'
import 'react-quill/dist/quill.bubble.css'
import ComponentContainerCard from '@/components/ComponentContainerCard'
import DropzoneFormInput from '@/components/form/DropzoneFormInput'
import Image from 'next/image'

const CompanyForm = () => {
  const iconRef = useRef()
  const favRef = useRef()
  const [loading, setLoading] = useState(false)

  const { data: companyData, isLoading } = useGetCompanyQuery()

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      logo: null,
      favIcon: null,
      companyName: '',
      website: '',
      supportEmail: '',
      address: '',
      contactNumber: '',
      whatsappNumber: '',
      timings: '',
      privacyPolicy: '',
      termAndCondition: '',
      aboutUs: '',
      helpandSupport: '',
    },
  })

  useEffect(() => {
    if (companyData) {
      reset({
        logo: companyData?.data?.logo,
        favIcon: companyData?.data?.favIcon,
        companyName: companyData?.data?.companyName,
        website: companyData?.data?.website,
        contactNumber: companyData?.data?.contactNumber,
        whatsappNumber: companyData?.data?.whatsappNumber,
        supportEmail: companyData?.data?.supportEmail,
        address: companyData?.data?.address,
        timing: companyData?.data?.timing,
        privacyPolicy: companyData?.data?.privacyPolicy,
        termAndCondition: companyData?.data?.termAndCondition,
        aboutUs: companyData?.data?.aboutUs,
        helpandSupport: companyData?.data?.helpandSupport,
      })
    } else {
      reset({
        logo: null,
        favIcon: null,
        companyName: '',
        website: '',
        supportEmail: '',
        address: '',
        contactNumber: '',
        whatsappNumber: '',
        timing: '',
        privacyPolicy: '',
        termAndCondition: '',
        aboutUs: '',
        helpandSupport: '',
      })
    }
  }, [companyData, reset])

  const onChangeIcon = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('logo', files[0])
    }
  }

  const handleIconChange = () => {
    iconRef.current.click()
  }

  const onChangeFavicon = (file) => {
    const { files } = file.target
    if (files && files.length !== 0) {
      setValue('favIcon', files[0])
    }
  }

  const handleFavChange = () => {
    favRef.current.click()
  }

  const [updateCompany] = useUpdateCompanyMutation()

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      const formData = new FormData()
      for (const key in data) {
        if (key === 'logo' && data[key] instanceof File) {
          formData.append(key, data[key])
        } else if (key === 'favIcon' && data[key] instanceof File) {
          formData.append(key, data[key])
        } else if (data[key] !== null && data[key] !== undefined) {
          formData.append(key, data[key])
        }
      }
      const res = await updateCompany({ data: formData, companyId: companyData?.data?._id }).unwrap()
      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
        reset({
          logo: null,
          favIcon: null,
          companyName: '',
          website: '',
          supportEmail: '',
          address: '',
          contactNumber: '',
          whatsappNumber: '',
          timing: '',
          privacyPolicy: '',
          termAndCondition: '',
          aboutUs: '',
          helpandSupport: '',
        })
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'company update error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
    setLoading(false)
  }

  const modules = {
    toolbar: [
      [
        {
          font: [],
        },
        {
          size: [],
        },
      ],
      ['bold', 'italic', 'underline', 'strike'],
      [
        {
          color: [],
        },
        {
          background: [],
        },
      ],
      [
        {
          script: 'super',
        },
        {
          script: 'sub',
        },
      ],
      [
        {
          header: [false, 1, 2, 3, 4, 5, 6],
        },
        'blockquote',
        'code-block',
      ],
      [
        {
          list: 'ordered',
        },
        {
          list: 'bullet',
        },
        {
          indent: '-1',
        },
        {
          indent: '+1',
        },
      ],
      [
        'direction',
        {
          align: [],
        },
      ],
      ['link', 'image', 'video'],
      ['clean'],
    ],
  }

  return (
    <Row>
      {isLoading || !companyData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Col lg={12}>
          <Card>
            <CardHeader>
              <CardTitle as={'h4'} className="d-flex align-items-center gap-1">
                <IconifyIcon icon="solar:settings-bold-duotone" className="text-primary fs-20" />
                General Settings
              </CardTitle>
            </CardHeader>
            <CardBody>
              <Row>
                <form className="row g-2" onSubmit={handleSubmit(onSubmit)}>
                  <Col md={6}>
                    <div className="d-flex flex-column align-items-center gap-2 mb-2">
                      <Image
                        width={100}
                        height={100}
                        src={
                          watch('logo') instanceof File
                            ? URL.createObjectURL(watch('logo'))
                            : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('logo')}` || avatar1
                        }
                        alt="avatar"
                        className="avatar-xl rounded-circle border border-light border-3"
                      />
                      <input type="file" className="form-control" ref={iconRef} onChange={onChangeIcon} accept="image/png, image/jpeg" hidden />
                      <Button onClick={handleIconChange}>Upload Logo</Button>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="d-flex flex-column align-items-center gap-2 mb-2">
                      <Image
                        width={100}
                        height={100}
                        src={
                          watch('favIcon') instanceof File
                            ? URL.createObjectURL(watch('favIcon'))
                            : `${process.env.NEXT_PUBLIC_IMAGE_URL}${watch('favIcon')}` || avatar1
                        }
                        alt="avatar"
                        className="avatar-xl rounded-circle border border-light border-3"
                      />
                      <input type="file" className="form-control" ref={favRef} onChange={onChangeFavicon} accept="image/png, image/jpeg" hidden />
                      <Button onClick={handleFavChange}>Upload favIcon</Button>
                    </div>
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="companyName" required type="text" label="Company Name" control={control} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="website" required type="text" label="Website" control={control} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="supportEmail" required type="email" label="Email" control={control} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="contactNumber" required type="number" label="Contact Number" control={control} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="whatsappNumber" required type="number" label="Whatsapp Number" control={control} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="address" required type="text" label="Address" control={control} />
                  </Col>
                  <Col md={6}>
                    <TextFormInput name="timing" required type="text" label="Timing" control={control} />
                  </Col>
                  <Col md={12}>
                    <ComponentContainerCard id="quill-snow-editor" title="Privacy Policy">
                      <Controller
                        name="privacyPolicy"
                        control={control}
                        render={({ field }) => <ReactQuill theme="snow" modules={modules} value={field.value || ''} onChange={field.onChange} />}
                      />
                    </ComponentContainerCard>
                  </Col>
                  <Col md={12}>
                    <ComponentContainerCard id="quill-snow-editor" title="Terms Condition">
                      <Controller
                        name="termAndCondition"
                        control={control}
                        render={({ field }) => <ReactQuill theme="snow" modules={modules} value={field.value || ''} onChange={field.onChange} />}
                      />
                    </ComponentContainerCard>
                  </Col>
                  <Col md={12}>
                    <ComponentContainerCard id="quill-snow-editor" title="About Us">
                      <Controller
                        name="aboutUs"
                        control={control}
                        render={({ field }) => <ReactQuill theme="snow" modules={modules} value={field.value || ''} onChange={field.onChange} />}
                      />
                    </ComponentContainerCard>
                  </Col>
                  <Col md={12}>
                    <ComponentContainerCard id="quill-snow-editor" title="Help and Support">
                      <Controller
                        name="helpandSupport"
                        control={control}
                        render={({ field }) => <ReactQuill theme="snow" modules={modules} value={field.value || ''} onChange={field.onChange} />}
                      />
                    </ComponentContainerCard>
                  </Col>
                  <Button type="submit" variant="primary" className="w-25 mx-auto" disabled={loading}>
                    Save
                  </Button>
                </form>
              </Row>
            </CardBody>
          </Card>
        </Col>
      )}
    </Row>
  )
}

export default CompanyForm
