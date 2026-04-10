'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { useGetPackageDetailsQuery } from '@/lib/api'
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

const PackageDetails = () => {
  const { id } = useParams() || {}
  const { data: packageDetail } = useGetPackageDetailsQuery({ packageId: id })

  return (
    <>
      <PageTItle title="PACKAGE DETAILS" />
      <Row className="justify-content-center">
        <Col lg={8}>
          <Link href="/package/package-list" className="mb-3 d-inline-block text-decoration-none d-inline-flex align-items-center">
            <IconifyIcon icon="mdi:arrow-left" className="me-2 fs-5 cursor-pointer" />
            <span>Back to Package List</span>
          </Link>
          <Card>
            <CardBody>
              <div className="clearfix pb-3 bg-info-subtle p-lg-3 p-2 m-n2 rounded position-relative">
                <div className="float-sm-start w-50">
                  <div className="mt-4 break-words break-all">
                    <h4>{packageDetail?.data?.name || '-'}</h4>
                    <p> Description : {packageDetail?.data?.description || '-'}</p>
                    <p className=""> Register Date : {formateTime(packageDetail?.data?.createdAt)}</p>
                    <p> Category: {packageDetail?.data?.categoryId?.name || '-'}</p>
                    <p> City: {packageDetail?.data?.cityId?.name || '-'}</p>
                    <p className="d-flex flex-wrap align-items-center gap-1">
                      <span className="me-2">Features:</span>

                      {packageDetail?.data?.features?.length > 0 ? (
                        packageDetail.data.features.map((feature, index) => (
                          <span key={index} className="badge bg-secondary text-white me-1 px-2 py-1 fs-13">
                            {feature}
                          </span>
                        ))
                      ) : (
                        <span>-</span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="float-sm-end">
                  <div className="table-responsive">
                    <table className="table table-borderless mb-0">
                      <tbody>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Duration Hours : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{packageDetail?.data?.durationHours}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Included Kilometers : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{packageDetail?.data?.includedKilometers}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Price Per Hour : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{packageDetail?.data?.pricePerHour}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Base Price : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{packageDetail?.data?.basePrice}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold">Extra Km Rate : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{packageDetail?.data?.extraKmRate}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold">Extra Time Rate : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{packageDetail?.data?.extraTimeRate}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold">Grace Period Minutes : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{packageDetail?.data?.gracePeriodMinutes}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold">Peak Hour Multiplier : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{packageDetail?.data?.peakHourMultiplier}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold">Disable : </p>
                          </td>
                          <td className="text-end px-0 py-1">
                            <span className={`badge bg-${packageDetail?.data?.disabled ? 'warning' : 'success'} text-white  px-2 py-1 fs-13`}>
                              {packageDetail?.data?.disabled ? 'True' : 'False'}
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
            </CardBody>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default PackageDetails
