'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { useGetDriverDetailsQuery, useGetUserDetailsQuery } from '@/lib/api'
import Image from 'next/image'
import logoDark from '@/assets/images/logo-dark.png'
import checkImg from '@/assets/images/check-2.png'
import { getProductData } from '@/helpers/data'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Alert, Card, CardBody, CardTitle, Col, Row } from 'react-bootstrap'
import { currency } from '@/context/constants'
import PageTItle from '@/components/PageTItle'
import Link from 'next/link'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import noImage from '@/assets/images/default.png'
import { formateTime } from '@/utils/date'

const DriverDetails = () => {
  const { id } = useParams() || {}
  const { data: driverDetail } = useGetDriverDetailsQuery({ driverId: id })

  return (
    <>
      <PageTItle title="DRIVER DETAILS" />
      <Row className="justify-content-center">
        <Col lg={8}>
          <Link href="/driver/driver-list" className="mb-3 d-inline-block text-decoration-none d-inline-flex align-items-center">
            <IconifyIcon icon="mdi:arrow-left" className="me-2 fs-5 cursor-pointer" />
            <span>Back to Driver List</span>
          </Link>
          <Card>
            <CardBody>
              <div className="clearfix pb-3 bg-info-subtle p-lg-3 p-2 m-n2 rounded position-relative">
                <div className="float-sm-start">
                  <div className="auth-logo">
                    <Image
                      className="logo-dark me-1 rounded-circle"
                      src={driverDetail?.driver?.image ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${driverDetail?.driver?.image}` : avatar1}
                      alt="logo-dark"
                      height={100}
                      width={100}
                    />
                  </div>
                  <div className="mt-4">
                    <h4>{driverDetail?.driver?.name || '-'}</h4>
                    <p> Email : {driverDetail?.driver?.email || '-'}</p>
                    <p> Phone : {driverDetail?.driver?.phone || '-'}</p>
                  </div>
                </div>
                <div className="float-sm-end">
                  <div className="table-responsive">
                    <table className="table table-borderless mb-0">
                      <tbody>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Aadhar Number : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{driverDetail?.driver?.aadharNumber}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> PAN Number : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{driverDetail?.driver?.panNumber}</td>
                        </tr>

                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Register Date : </p>
                          </td>
                          <td className="text-end text-dark fw-medium px-0 py-1">{formateTime(driverDetail?.driver?.createdAt)}</td>
                        </tr>

                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Rating : </p>
                          </td>
                          <td className="text-end text-dark fw-medium px-0 py-1">{driverDetail?.driver?.rating}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Start Duty : </p>
                          </td>
                          <td className="text-end px-0 py-1">
                            <span className={`badge bg-${driverDetail?.driver?.startDuty ? 'warning' : 'success'} text-white  px-2 py-1 fs-13`}>
                              {driverDetail?.driver?.startDuty ? 'True' : 'False'}
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Verification Status : </p>
                          </td>
                          <td className="text-end px-0 py-1">
                            <span
                              className={`badge bg-${driverDetail?.driver?.verificationStatus === 'pending' ? 'warning' : driverDetail?.driver?.verificationStatus === 'verified' ? 'success' : 'Error'} text-white  px-2 py-1 fs-13`}>
                              {driverDetail?.driver?.verificationStatus}
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Status : </p>
                          </td>
                          <td className="text-end px-0 py-1">
                            <span className={`badge bg-${driverDetail?.driver?.disable ? 'warning' : 'success'} text-white  px-2 py-1 fs-13`}>
                              {driverDetail?.driver?.disable ? 'True' : 'False'}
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
                    <CardTitle as={'h4'}>Aadhaar Card Front :</CardTitle>
                    <div className="mt-3">
                      <div className="auth-logo">
                        <Image
                          className="logo-dark me-1 w-100 h-100"
                          src={
                            driverDetail?.driver?.aadharImageFront
                              ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${driverDetail?.driver?.aadharImageFront}`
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
                    <CardTitle as={'h4'}>Aadhaar Card Back :</CardTitle>
                    <div className="mt-3">
                      <div className="auth-logo">
                        <Image
                          className="logo-dark me-1 w-100 h-100"
                          src={
                            driverDetail?.driver?.aadharImageBack
                              ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${driverDetail?.driver?.aadharImageBack}`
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
                    <CardTitle as={'h4'}>PAN Card :</CardTitle>
                    <div className="mt-3">
                      <div className="auth-logo">
                        <Image
                          className="logo-dark me-1 w-100 h-100"
                          src={driverDetail?.driver?.PANImage ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${driverDetail?.driver?.PANImage}` : noImage}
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
                    <CardTitle as={'h4'}>DL Card :</CardTitle>
                    <div className="mt-3">
                      <div className="auth-logo">
                        <Image
                          className="logo-dark me-1 w-100 h-100"
                          src={driverDetail?.driver?.DLImage ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${driverDetail?.driver?.DLImage}` : noImage}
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
                    <CardTitle as={'h4'}>RC Card :</CardTitle>
                    <div className="mt-3">
                      <div className="auth-logo">
                        <Image
                          className="logo-dark me-1 w-100 h-100"
                          src={driverDetail?.driver?.RcImage ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${driverDetail?.driver?.RcImage}` : noImage}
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

export default DriverDetails
