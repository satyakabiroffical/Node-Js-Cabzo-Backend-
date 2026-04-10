'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { useGetUserDetailsQuery } from '@/lib/api'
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
import { formateTime } from '@/utils/date'
// export const metadata = {
//   title: 'Invoice Details',
// }

const UserDetails = () => {
  const { id } = useParams() || {} // id is string | undefined
  const { data: userDetail } = useGetUserDetailsQuery({ userId: id })

  return (
    <>
      <PageTItle title="USER DETAILS" />
      <Row className="justify-content-center">
        <Col lg={8}>
          <Link href="/user/user-list" className="mb-3 d-inline-block text-decoration-none d-inline-flex align-items-center">
            <IconifyIcon icon="mdi:arrow-left" className="me-2 fs-5 cursor-pointer" />
            <span>Back to User List</span>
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
                    {/* <address className="mt-3 mb-0">
                      1729 Bangor St,
                      <br />
                      Houlton, ME, 04730 , United States <br />
                      <abbr title="Phone">Phone:</abbr> +1(142)-532-9109
                    </address> */}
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
                            <span className={`badge bg-${userDetail?.user?.referralRewardClaimed ? 'warning' : 'success'} text-white  px-2 py-1 fs-13`}>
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
              {/* <div className="clearfix pb-3 mt-4">
                <div className="float-sm-start">
                  <div>
                    <CardTitle as={'h4'}>Plan Details :</CardTitle>
                    <div className="mt-3">
                      <h4> {userDetail?.user?.planDetails?.planName || '-'}</h4>
                      <p className="mb-2">{userDetail?.user?.planDetails?.planDescription || '-'}</p>
                      <p className="mb-2">
                        <span className="">Prize :</span> {userDetail?.user?.planDetails?.planPrice}
                      </p>
                      <p className="mb-2">
                        <span className="">Duration :</span> {userDetail?.user?.planDetails?.planDuration}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="float-sm-end">
                  <div>
                    <div className="mt-3">
                      <p className="mb-2">
                        <span>Plan Type : </span>
                        {userDetail?.user?.planDetails?.planType || '-'}
                      </p>
                      <p className="mb-2">
                        <span>Plan Start Time : </span>
                        {userDetail?.user?.planDetails?.planStartTime ? formateTime(userDetail?.user?.planDetails?.planStartTime) : 'N/A'}
                      </p>
                      <p className="mb-2">
                        <span>Plan Expire Time : </span>
                        {userDetail?.user?.planDetails?.planExpireTime ? formateTime(userDetail?.user?.planDetails?.planExpireTime) : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
              </div> */}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default UserDetails
