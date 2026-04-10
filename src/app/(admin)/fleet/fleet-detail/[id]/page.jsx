'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { useGetUserDetailsQuery } from '@/lib/api'
import Image from 'next/image'
import logoDark from '@/assets/images/logo-dark.png'
import checkImg from '@/assets/images/check-2.png'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Alert, Card, CardBody, CardTitle, Col, Row } from 'react-bootstrap'
import { currency } from '@/context/constants'
import PageTItle from '@/components/PageTItle'
import Link from 'next/link'
import avatar1 from '@/assets/images/users/dummy-avatar.jpg'
import { formateTime } from '@/utils/date'

const FleetDetails = () => {
  const { id } = useParams() || {}
  const { data: userDetail } = useGetUserDetailsQuery({ userId: id })

  return (
    <>
      <PageTItle title="FLEET DETAILS" />
      <Row className="justify-content-center">
        <Col lg={8}>
          <Link href="/fleet/fleet-list" className="mb-3 d-inline-block text-decoration-none d-inline-flex align-items-center">
            <IconifyIcon icon="mdi:arrow-left" className="me-2 fs-5 cursor-pointer" />
            <span>Back to Fleet List</span>
          </Link>
          <Card>
            <CardBody>
              <div className="clearfix pb-3 bg-info-subtle p-lg-3 p-2 m-n2 rounded position-relative">
                <div className="float-sm-start">
                  <div className="auth-logo">
                    <Image
                      className="logo-dark me-1 rounded-circle"
                      src={userDetail?.user?.image ? `${process.env.NEXT_PUBLIC_IMAGE_URL}${userDetail?.user?.image}` : avatar1}
                      alt="logo-dark"
                      height={50}
                      width={50}
                    />
                  </div>
                  <div className="mt-4">
                    <h4>{userDetail?.user?.name || '-'}</h4>
                    <p> Email : {userDetail?.user?.email || '-'}</p>
                    <p> Phone : {userDetail?.user?.phone || '-'}</p>
                  </div>
                </div>
                <div className="float-sm-end">
                  <div className="table-responsive">
                    <table className="table table-borderless mb-0">
                      <tbody>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0 text-dark fw-semibold"> Referral Code : </p>
                          </td>
                          <td className="text-end text-dark fw-semibold px-0 py-1">{userDetail?.user?.referralCode}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Register Date : </p>
                          </td>
                          <td className="text-end text-dark fw-medium px-0 py-1">{formateTime(userDetail?.user?.createdAt)}</td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Status : </p>
                          </td>
                          <td className="text-end px-0 py-1">
                            <span className={`badge bg-${userDetail?.user?.disable ? 'warning' : 'success'} text-white  px-2 py-1 fs-13`}>
                              {userDetail?.user?.disable ? 'True' : 'False'}
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="p-0 pe-5 py-1">
                            <p className="mb-0">Referral Reward Claimed : </p>
                          </td>
                          <td className="text-end px-0 py-1">
                            <span
                              className={`badge bg-${userDetail?.user?.referralRewardClaimed ? 'warning' : 'success'} text-white  px-2 py-1 fs-13`}>
                              {userDetail?.user?.referralRewardClaimed ? 'True' : 'False'}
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

export default FleetDetails
