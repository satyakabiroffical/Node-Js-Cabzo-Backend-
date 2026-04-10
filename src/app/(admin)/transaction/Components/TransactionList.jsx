'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { currency } from '@/context/constants'
import { useDisableSubcriptionMutation, useGetLanguageQuery, useGetSubscriptionQuery, useGetTransactionQuery } from '@/lib/api'
import { formateTime } from '@/utils/date'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Card, CardFooter, CardHeader, CardTitle, Dropdown, DropdownMenu, DropdownToggle, FormCheck, Spinner } from 'react-bootstrap'
import useToggle from '@/hooks/useToggle'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import TransactionUpdateForm from './TransactionUpdateForm'
import useDebounce from '@/utils/useDebounce'

const TransactionCard = ({ idx, data, setIsUpdate, toggle, setCurrentData, currentPage }) => {
  return (
    <tr>
      <td> {(currentPage - 1) * 20 + idx + 1}</td>
      <td>
        <div className="d-flex flex-column align-items-start gap-0">
          <div>Name :- {data?.userId?.name || '-'}</div>
          <div>Phone :- {data?.userId?.phone || '-'}</div>
          <div>Eamil :- {data?.userId?.email || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex flex-column align-items-start gap-0">
          <div>Name :- {data?.driverId?.name || '-'}</div>
          <div>Phone :- {data?.driverId?.phone || '-'}</div>
          <div>Eamil :- {data?.driverId?.email || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.amount || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.orderId || '-'}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.transactionType || '-'}</div>
        </div>
      </td>
      <td>
        <span className={`badge bg-${data?.type === 'debit' ? 'secondary' : data?.type === 'credit' ? 'primary' : 'dark'} text-white py-1 px-2`}>
          {data?.type}
        </span>
      </td>
      <td>
        <td>
          {data?.status === 'PENDING' ? (
            <Dropdown className="w-[350px]">
              <Dropdown.Toggle as="span" className={`badge cursor-pointer bg-warning-subtle text-warning py-1 px-2`} id="dropdown-status">
                {data?.status}
              </Dropdown.Toggle>

              <Dropdown.Menu className="dropdown-menu-end">
                <Dropdown.Item
                  onClick={() => {
                    setIsUpdate(true)
                    setCurrentData(data)
                    toggle()
                  }}>
                  Approved
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() => {
                    setIsUpdate(false)
                    setCurrentData(data)
                    toggle()
                  }}>
                  Reject
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          ) : (
            <span
              className={`badge bg-${
                data?.status === 'APPROVED' ? 'success-subtle' : 'danger-subtle'
              } text-${data?.status === 'APPROVED' ? 'success' : 'danger'} py-1 px-2`}>
              {data?.status}
            </span>
          )}
        </td>
      </td>

      <td>
        <div className="d-flex align-items-center gap-2">
          <div>{data?.transactionId || '-'}</div>
        </div>
      </td>
    </tr>
  )
}

const TransactionList = () => {
  const [status, setStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const debounceSearch = useDebounce(search, 500)
  const { data: transactionData, isLoading } = useGetTransactionQuery({ page: currentPage, search: debounceSearch, Type: status })
  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const { isTrue, toggle } = useToggle()

  useEffect(() => {
    setCurrentPage(1)
  }, [search, status])

  const handlePageClick = (page) => {
    if (page >= 1 && page <= transactionData?.pagination?.pages) {
      setCurrentPage(page)
    }
  }

  const renderPagination = () => {
    const pages = []
    for (let i = 1; i <= transactionData?.pagination?.pages; i++) {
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
      {isLoading || !transactionData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              All Transaction List
            </CardTitle>
            <form className="app-search d-none d-md-block ms-2">
              <div className="position-relative">
                <input
                  type="search"
                  className="form-control py-1 "
                  placeholder="Search..."
                  autoComplete="off"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </form>
            <Dropdown className="w-[350px]">
              <DropdownToggle
                as={'a'}
                href="#"
                className="btn btn-sm btn-outline-light content-none w-[350px]"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                {status === '' ? 'All' : status === 'CREDIT' ? 'Credit' : 'Debit'}
                <IconifyIcon width={16} height={16} className="ms-1" icon="bx:chevron-down" />
              </DropdownToggle>
              <DropdownMenu className="dropdown-menu-end">
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('')}>
                  All
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('CREDIT')}>
                  Credit
                </Dropdown.Item>
                <Dropdown.Item className="dropdown-item" onClick={() => setStatus('DEBIT')}>
                  Debit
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
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      User Details
                    </th>
                    <th
                      style={{
                        minWidth: 150,
                      }}>
                      Driver Details
                    </th>
                    <th>Amount</th>
                    <th>order Id</th>
                    <th>Transaction Type</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Transaction Id</th>
                  </tr>
                </thead>
                <tbody>
                  {transactionData?.data?.length > 0 ? (
                    transactionData?.data?.map((item, idx) => (
                      <TransactionCard
                        key={idx}
                        data={item}
                        idx={idx}
                        setIsUpdate={setIsUpdate}
                        toggle={toggle}
                        setCurrentData={setCurrentData}
                        currentPage={currentPage}
                      />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center">
                        No Transaction found.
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

                <li className={`page-item ${currentPage === transactionData?.pagination?.pages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageClick(currentPage + 1)}
                    disabled={currentPage === transactionData?.pagination?.pages}>
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </CardFooter>
          <TransactionUpdateForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} />
        </Card>
      )}
    </>
  )
}
export default TransactionList
