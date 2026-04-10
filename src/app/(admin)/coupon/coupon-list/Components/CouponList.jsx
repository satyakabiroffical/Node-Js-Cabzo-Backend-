'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { currency } from '@/context/constants'
import { useDeleteCouponMutation, useDisableCouponMutation, useGetCouponQuery } from '@/lib/api'
import { formateTime, formateTimeWithDate } from '@/utils/date'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, Dropdown, DropdownMenu, DropdownToggle, FormCheck, Spinner } from 'react-bootstrap'
import useToggle from '@/hooks/useToggle'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import CouponForm from './CouponForm'
import ConfirmModal from './ConfirmModal'

const CouponCard = ({ idx, data, setIsUpdate, toggle, setCurrentData, confirmModalToggle, currentPage, handleStatus }) => {
  return (
    <tr>
      <td> {(currentPage - 1) * 20 + idx + 1}</td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.code || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.description || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.cityId?.name || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex flex-column align-items-start gap-0">
          <div>Flat Discount :- {data?.flatDiscountAmount || 'N/A'}</div>
          <div>Min Discount :- {data?.minAmount || 'N/A'}</div>
          <div>Max Discount :- {data?.maxDiscountAmount || 'N/A'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.allowedTimes}</div>
        </div>
      </td>
      <td>
        <div className="d-flex flex-column align-items-start gap-0">
          <div>Start :- {formateTime(data?.startDate)}</div>
          <div>Expiry :- {formateTime(data?.expiryDate)}</div>
        </div>
      </td>
      <td>
        <FormCheck type="switch" id="switch2" className="cursor-pointer" checked={data?.disabled} onChange={() => handleStatus(data?._id)} />
      </td>
      <td>
        <div className="d-flex gap-2">
          {/* <Link href="" className="btn btn-light btn-sm">
            <IconifyIcon icon="solar:eye-broken" className="align-middle fs-18" />
          </Link> */}
          <button className="btn btn-soft-primary btn-sm" type="button">
            <IconifyIcon
              icon="solar:pen-2-broken"
              className="align-middle fs-18"
              onClick={() => {
                setIsUpdate(true)
                setCurrentData(data)
                toggle()
              }}
            />
          </button>
          <button className="btn btn-soft-primary btn-sm" type="button">
            <IconifyIcon
              icon="solar:trash-bin-minimalistic-2-broken"
              className="align-middle fs-18"
              onClick={() => {
                setCurrentData(data)
                confirmModalToggle()
              }}
            />
          </button>
          {/* <Link href="" className="btn btn-soft-danger btn-sm">
            <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
          </Link> */}
        </div>
      </td>
    </tr>
  )
}

const CouponList = () => {
  const [status, setStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const { data: couponData, isLoading } = useGetCouponQuery({ page: currentPage, search: '', disabled: status })
  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const [loading, setLoading] = useState(false)
  const { isTrue, toggle } = useToggle()
  const { isTrue: isTrueConfirmModal, toggle: confirmModalToggle } = useToggle()

  const [deleteCoupon] = useDeleteCouponMutation()

  const handleDelete = async (Id) => {
    setLoading(true)
    try {
      const res = await deleteCoupon(Id).unwrap()
      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
        confirmModalToggle()
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'coupon delete error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
    setLoading(false)
  }

  const [disableCoupon] = useDisableCouponMutation()

  const handleStatus = async (Id) => {
    try {
      const res = await disableCoupon({ couponId: Id }).unwrap()
      if (res?.success) {
        toast.success(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      } else {
        toast.error(res?.message, {
          position: 'top-right',
          autoClose: 5000,
          closeButton: false,
        })
      }
    } catch (error) {
      console.log(error, 'Coupon status error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
  }

  const handlePageClick = (page) => {
    if (page >= 1 && page <= couponData?.page) {
      setCurrentPage(page)
    }
  }

  const renderPagination = () => {
    const pages = []
    for (let i = 1; i <= couponData?.page; i++) {
      pages.push(
        <li key={i} className={`page-item ${currentPage === i ? 'active' : ''}`}>
          <button className="page-link" onClick={() => handlePageClick(i)}>
            {i}
          </button>
        </li>,
      )
    }
    return pages
  }
  return (
    <>
      {isLoading || !couponData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              All Coupon List
            </CardTitle>
            <div
              className="btn btn-sm btn-primary"
              onClick={() => {
                setIsUpdate(false)
                toggle()
              }}>
              Add Coupon
            </div>
            <Dropdown className="w-[350px]">
              <DropdownToggle
                as={'a'}
                href="#"
                className="btn btn-sm btn-outline-light content-none w-[350px]"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                {status === '' ? 'All' : status === 'false' ? 'Enable' : 'Disable'}
                <IconifyIcon width={16} height={16} className="ms-1" icon="bx:chevron-down" />
              </DropdownToggle>
              <DropdownMenu className="dropdown-menu-end">
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('')}>
                  All
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('false')}>
                  Enable
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('true')}>
                  Disable
                </Dropdown.Item>
              </DropdownMenu>
            </Dropdown>
          </CardHeader>
          <div>
            <div className="table-responsive">
              <table className="table align-middle mb-0 table-hover table-centered">
                <thead className="bg-light-subtle">
                  <tr>
                    <th
                      style={{
                        width: 50,
                      }}>
                      S.No.
                    </th>
                    <th>Code</th>
                    <th
                      style={{
                        minWidth: 100,
                      }}>
                      Description
                    </th>
                    <th
                      style={{
                        minWidth: 100,
                      }}>
                      City
                    </th>
                    <th
                      style={{
                        minWidth: 170,
                      }}>
                      Amount & Offers
                    </th>
                    <th
                      style={{
                        minWidth: 100,
                      }}>
                      Allowed Times
                    </th>
                    <th
                      style={{
                        minWidth: 160,
                      }}>
                      Date
                    </th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {couponData?.data?.length > 0 ? (
                    couponData?.data?.map((item, idx) => (
                      <CouponCard
                        key={idx}
                        data={item}
                        idx={idx}
                        currentPage={currentPage}
                        setIsUpdate={setIsUpdate}
                        toggle={toggle}
                        setCurrentData={setCurrentData}
                        confirmModalToggle={confirmModalToggle}
                        handleStatus={handleStatus}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="text-center">
                        No Coupon found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <CardFooter className="border-top">
            <nav aria-label="Page navigation">
              <ul className="pagination justify-content-end mb-0">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => handlePageClick(currentPage - 1)} disabled={currentPage === 1}>
                    Previous
                  </button>
                </li>

                {renderPagination()}

                <li className={`page-item ${currentPage === couponData?.page ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => handlePageClick(currentPage + 1)} disabled={currentPage === couponData?.page}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </CardFooter>
          <CouponForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} />
          <ConfirmModal
            isTrue={isTrueConfirmModal}
            toggle={confirmModalToggle}
            currentData={currentData}
            handleDelete={handleDelete}
            loading={loading}
          />
        </Card>
      )}
    </>
  )
}
export default CouponList
