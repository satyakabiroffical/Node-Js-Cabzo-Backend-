'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import {  useGetVehicleDetailsQuery } from '@/lib/api'
import Image from 'next/image'
import logoDark from '@/assets/images/logo-dark.png'
import checkImg from '@/assets/images/check-2.png'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Alert, Card, CardBody, CardTitle, Col, Row } from 'react-bootstrap'
import { currency } from '@/context/constants'
import PageTItle from '@/components/PageTItle'
import Link from 'next/link'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import noImage from '@/assets/images/default.png'
import { formateTime } from '@/utils/date'


const VehicleDetails = () => {
  const { id } = useParams() || {} 
  const { data: vehicleDetail } = useGetVehicleDetailsQuery({ vehicleId: id })

  return (
    <>
      <PageTItle title="VEHICLE DETAILS" />
      <Row className="justify-content-center">
        <Col lg={8}>
          <Link href="/vehicle/vehicle-list" className="mb-3 d-inline-block text-decoration-none d-inline-flex align-items-center">
            <IconifyIcon icon="mdi:arrow-left" className="me-2 fs-5 cursor-pointer" />
            <span>Back to Vehicle List</span>
          </Link>
          <Card>
            <CardBody>
              <div className="clearfix pb-3 bg-info-subtle p-lg-3 p-2 m-n2 rounded position-relative">
                <div className="float-sm-start">
      
                  <div className="mt-4 break-words break-all">
                    <h4>{vehicleDetail?.vehicle?.vehicleName || '-'}</h4>
                    <p> Vehicle No. : {vehicleDetail?.vehicle?.vehicleNumber || '-'}</p>
                    <p className=""> Register Date : {formateTime(vehicleDetail?.vehicle?.createdAt)}</p>
                    <p> Vehicle Type : {vehicleDetail?.vehicle?.vehicleType?.name || '-'}</p>
                    <p> Vehicle BaseFare : {vehicleDetail?.vehicle?.vehicleType?.baseFare || '-'}</p>
                
                  </div>
                </div>
                <div className="float-sm-end">
                  <div className="table-responsive">
                    <table className="table table-borderless mb-0">
                      <tbody>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Vehicle Color : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{vehicleDetail?.vehicle?.vehicleColor}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Vehicle Model : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{vehicleDetail?.vehicle?.vehicleModel}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Vehicle Year : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{vehicleDetail?.vehicle?.vehicleYear}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Vehicle Capacity : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{vehicleDetail?.vehicle?.vehicleCapacity}</td>
                        </tr>
        
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">CreatedBy Model : </p>
                          </td>
                          <td className="text-end text-dark fw-medium px-0 py-1">{vehicleDetail?.vehicle?.createdByModel}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Disable : </p>
                          </td>
                          <td className="text-end px-0 py-1">
                            <span className={`badge bg-${vehicleDetail?.vehicle?.disable ? 'warning' : 'success'} text-white  px-2 py-1 fs-13`}>
                              {vehicleDetail?.vehicle?.disable ? 'True' : 'False'}
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Verification Status : </p>
                          </td>
                          <td className="text-end px-0 py-1">
                            <span
                              className={`badge text-uppercase bg-${vehicleDetail?.vehicle?.verificationStatus === 'verified' ? 'success' : vehicleDetail?.vehicle?.verificationStatus === 'pending' ? 'info' : vehicleDetail?.vehicle?.verificationStatus === 'rejected' ? 'warning' : 'dark'} text-white  px-2 py-1 fs-13`}>
                              {vehicleDetail?.vehicle?.verificationStatus}
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Vehicle Status : </p>
                          </td>
                          <td className="text-end px-0 py-1">
                            <span
                              className={`badge bg-${vehicleDetail?.vehicle?.vehicleStatus === 'Active' ? 'success' : vehicleDetail?.vehicle?.vehicleStatus === 'Maintenance' ? 'info' : vehicleDetail?.vehicle?.vehicleStatus === 'Inactive' ? 'warning' : 'dark'} text-white  px-2 py-1 fs-13`}>
                              {vehicleDetail?.vehicle?.vehicleStatus}
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="position-absolute top-100 start-50 translate-middle">
                  <Image src={checkImg} alt="check-2" className="img-fluid" />
                </div>
              </div>
              <div className="clearfix pb-3 mt-4 d-flex flex-column gap-4 justify-content-between">
                <div className=" w-100">
                  <div>
                    <CardTitle as={'h4'}>Vehicle Image :</CardTitle>
                    <div className="mt-3">
                      <div className="auth-logo">
                        <Image
                          className="logo-dark me-1 w-100 h-100"
                          src={
                            vehicleDetail?.vehicle?.vehicleImage
                              ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${vehicleDetail?.vehicle?.vehicleImage}`
                              : noImage
                          }
                          alt="logo-dark"
                          height={100}
                          width={100}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className=" w-100">
                  <div>
                    <CardTitle as={'h4'}>Vehicle Number Image :</CardTitle>
                    <div className="mt-3">
                      <div className="auth-logo">
                        <Image
                          className="logo-dark me-1 w-100 h-100"
                          src={
                            vehicleDetail?.vehicle?.vehicleNumberImage
                              ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${vehicleDetail?.vehicle?.vehicleNumberImage}`
                              : noImage
                          }
                          alt="logo-dark"
                          height={100}
                          width={100}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className=" w-100">
                  <div>
                    <CardTitle as={'h4'}>Vehicle Insurane Image :</CardTitle>
                    <div className="mt-3">
                      <div className="auth-logo">
                        <Image
                          className="logo-dark me-1 w-100 h-100"
                          src={
                            vehicleDetail?.vehicle?.vehicleInsuraneImage
                              ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${vehicleDetail?.vehicle?.vehicleInsuraneImage}`
                              : noImage
                          }
                          alt="logo-dark"
                          height={100}
                          width={100}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default VehicleDetails
