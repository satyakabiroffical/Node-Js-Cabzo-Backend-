'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import ReactApexChart from 'react-apexcharts'
import { Card, CardBody, CardFooter, CardTitle, Col, Form, Row } from 'react-bootstrap'
import { useGetDashboardQuery, useGetDashboardRevenueQuery, useGetDashboardStaticsQuery } from '@/lib/api'
import { useState } from 'react'
import useDebounce from '@/utils/useDebounce'

const Stats = () => {
  const [graphYear, setGraphYear] = useState()

  const [filter, setFilter] = useState('alltime')

  const debounceYear = useDebounce(graphYear, 500)
  const debounceFilter = useDebounce(filter, 500)

  const { data: dashboardData } = useGetDashboardQuery({ year: debounceYear })
  const { data: revenueData } = useGetDashboardRevenueQuery({ filter: debounceFilter })
  const { data: staticData } = useGetDashboardStaticsQuery()

  const userYearlyOptions = {
    series: [
      {
        name: 'Users Joined',
        type: 'bar',
        data: dashboardData?.data?.usersJoined?.length > 0 ? dashboardData?.data?.usersJoined?.map((ele) => ele) : [],
      },
      // {
      //   name: 'Views',
      //   type: 'area',
      //   data: dashboardData?.data?.usersJoined?.length > 0 ? dashboardData?.data?.usersJoined?.map((ele) => ele) : [],
      // },
    ],
    chart: {
      height: 313,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      dashArray: [0, 0],
      width: [0, 2],
      curve: 'smooth',
    },
    fill: {
      opacity: [1, 1],
      type: ['solid', 'gradient'],
      gradient: {
        type: 'vertical',
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90],
      },
    },
    markers: {
      size: [0, 0],
      strokeWidth: 2,
      hover: {
        size: 4,
      },
    },
    xaxis: {
      categories:
        dashboardData?.data?.trends?.daily?.length > 0
          ? dashboardData?.data?.trends?.daily?.map((ele) => ele?._id)
          : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      axisBorder: {
        show: false,
      },
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: -2,
        bottom: 0,
        left: 10,
      },
    },
    legend: {
      show: true,
      horizontalAlign: 'center',
      offsetX: 0,
      offsetY: 5,
      markers: {
        width: 9,
        height: 9,
        radius: 6,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: '30%',
        barHeight: '70%',
        borderRadius: 3,
      },
    },
    colors: ['#ff6c2f', '#22c55e'],
    tooltip: {
      shared: true,
      y: [
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
      ],
    },
  }

  const driverYearlyOptions = {
    series: [
      {
        name: 'Drivers Joined',
        type: 'bar',
        data: dashboardData?.data?.driversJoined?.length > 0 ? dashboardData?.data?.driversJoined?.map((ele) => ele) : [],
      },
      // {
      //   name: 'Debit',
      //   type: 'area',
      //   data: dashboardData?.data?.trends?.revenue?.length > 0 ? dashboardData?.data?.trends?.revenue?.map((ele) => ele?.totalDebit) : [],
      // },
      // {
      //   name: 'Transaction',
      //   type: 'area',
      //   data: dashboardData?.data?.trends?.revenue?.length > 0 ? dashboardData?.data?.trends?.revenue?.map((ele) => ele?.transactionCount) : [],
      // },
    ],
    chart: {
      height: 313,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      dashArray: [0, 0],
      width: [0, 2],
      curve: 'smooth',
    },
    fill: {
      opacity: [1, 1],
      type: ['solid', 'gradient'],
      gradient: {
        type: 'vertical',
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90],
      },
    },
    markers: {
      size: [0, 0],
      strokeWidth: 2,
      hover: {
        size: 4,
      },
    },
    xaxis: {
      categories:
        dashboardData?.data?.trends?.revenue?.length > 0
          ? dashboardData?.data?.trends?.revenue?.map((ele) => ele?._id)
          : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      axisBorder: {
        show: false,
      },
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: -2,
        bottom: 0,
        left: 10,
      },
    },
    legend: {
      show: true,
      horizontalAlign: 'center',
      offsetX: 0,
      offsetY: 5,
      markers: {
        width: 9,
        height: 9,
        radius: 6,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: '30%',
        barHeight: '70%',
        borderRadius: 3,
      },
    },
    colors: ['#ff6c2f', '#22c55e'],
    tooltip: {
      shared: true,
      y: [
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
      ],
    },
  }

  const fleetYearlyOptions = {
    series: [
      {
        name: 'Fleets Joined',
        type: 'bar',
        data: dashboardData?.data?.fleetsJoined?.length > 0 ? dashboardData?.data?.fleetsJoined?.map((ele) => ele) : [],
      },
      // {
      //   name: 'Clicks',
      //   type: 'area',
      //   data: [8, 12, 7, 17, 21, 11, 5, 9, 7, 29, 12, 35],
      // },
    ],
    chart: {
      height: 313,
      type: 'line',
      toolbar: {
        show: false,
      },
    },
    stroke: {
      dashArray: [0, 0],
      width: [0, 2],
      curve: 'smooth',
    },
    fill: {
      opacity: [1, 1],
      type: ['solid', 'gradient'],
      gradient: {
        type: 'vertical',
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90],
      },
    },
    markers: {
      size: [0, 0],
      strokeWidth: 2,
      hover: {
        size: 4,
      },
    },
    xaxis: {
      categories:
        dashboardData?.data?.trends?.userGrowth?.length > 0
          ? dashboardData?.data?.trends?.userGrowth?.map((ele) => ele?._id)
          : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      axisBorder: {
        show: false,
      },
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      padding: {
        top: 0,
        right: -2,
        bottom: 0,
        left: 10,
      },
    },
    legend: {
      show: true,
      horizontalAlign: 'center',
      offsetX: 0,
      offsetY: 5,
      markers: {
        width: 9,
        height: 9,
        radius: 6,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 0,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: '30%',
        barHeight: '70%',
        borderRadius: 3,
      },
    },
    colors: ['#ff6c2f', '#22c55e'],
    tooltip: {
      shared: true,
      y: [
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
        {
          formatter: function (y) {
            if (typeof y !== 'undefined') {
              return y.toFixed(1)
            }
            return y
          },
        },
      ],
    },
  }

  // Drivrer

  const chartOptionsDriver = {
    chart: {
      type: 'pie',
    },
    labels: ['Total', 'Active', 'InActive'],
    legend: {
      position: 'bottom',
    },
  }

  const chartSeriesDriver = [
    staticData?.data?.totalDrivers || 40,
    staticData?.data?.activeDrivers || 30,
    staticData?.data?.totalDrivers - staticData?.data?.activeDrivers || 10,
  ]

  // trips percentage

  const chartOptionsTips = {
    chart: {
      type: 'pie',
    },
    labels: ['Total', 'Ongoing', 'Completed', 'Cancelled'],
    legend: {
      position: 'bottom',
    },
  }

  const chartSeriesTips = [
    staticData?.data?.totalTrips || 50,
    staticData?.data?.ongoingTrips || 30,
    staticData?.data?.completedTrips || 15,
    staticData?.data?.cancelledTrips || 5,
  ]

  // revenue distribution pie chart

  const chartOptions = {
    chart: {
      type: 'pie',
    },
    labels: ['Total Revenue', 'Avg. Revenue'],
    legend: {
      position: 'bottom',
    },
  }

  return (
    <>
      <Col xs={6}>
        <Card>
          <div className="w-full bg-white rounded-2xl p-4 shadow">
            <h3 className="text-md font-semibold mb-4">Driver</h3>
            <ReactApexChart options={chartOptionsDriver} series={chartSeriesDriver} type="pie" height={320} />
          </div>
        </Card>
      </Col>
      <Col xs={6}>
        <Card>
          <div className="w-full bg-white rounded-2xl p-4 shadow">
            <h3 className="text-md font-semibold mb-4">Trips Analytics</h3>
            <ReactApexChart options={chartOptionsTips} series={chartSeriesTips} type="pie" height={320} />
          </div>
        </Card>
      </Col>
      <Col xs={12}>
        <Form.Group className="mb-3 text-md" controlId="startDate">
          <Form.Label className="fs-4 font-bold text-black">Yearly Graph filter By Year</Form.Label>
          <Form.Control type="number" name="Year" value={graphYear} onChange={(e) => setGraphYear(e.target.value)} placeholder="Select Year" />
        </Form.Group>
      </Col>
      <Col xxl={12}>
        <Card>
          <CardBody>
            <div className="d-flex justify-content-between align-items-center">
              <CardTitle as={'h4'}>User Graph</CardTitle>
       
            </div>
            <div dir="ltr">
              <div id="dash-performance-chart" className="apex-charts" />
              <ReactApexChart options={userYearlyOptions} series={userYearlyOptions.series} height={313} type="line" className="apex-charts" />
            </div>
          </CardBody>
        </Card>
      </Col>
      <Col xxl={12}>
        <Card>
          <CardBody>
            <div className="d-flex justify-content-between align-items-center">
              <CardTitle as={'h4'}>Driver Graph</CardTitle>
   
            </div>
            <div dir="ltr">
              <div id="dash-performance-chart" className="apex-charts" />
              <ReactApexChart options={driverYearlyOptions} series={driverYearlyOptions.series} height={313} type="line" className="apex-charts" />
            </div>
          </CardBody>
        </Card>
      </Col>
      <Col xxl={12}>
        <Card>
          <CardBody>
            <div className="d-flex justify-content-between align-items-center">
              <CardTitle as={'h4'}>Fleet Graph</CardTitle>

            </div>
            <div dir="ltr">
              <div id="dash-performance-chart" className="apex-charts" />
              <ReactApexChart options={fleetYearlyOptions} series={fleetYearlyOptions.series} height={313} type="line" className="apex-charts" />
            </div>
          </CardBody>
        </Card>
      </Col>
      <Col sm={6}>
        <Row>
          <Col xs={12}>
            <div className="alert alert-primary text-truncate mb-3" role="alert">
              Vehicle Analytics
            </div>
          </Col>
          <Col md={12}>
            <Card className="overflow-hidden">
              <CardBody>
                <Row>
                  <Col xs={6}>
                    <div className="avatar-md bg-soft-primary rounded  flex-centered">
                      <IconifyIcon icon="solar:user-rounded-line-duotone" className=" fs-24 text-primary" />
                    </div>
                  </Col>
                  <Col xs={6} className="text-end">
                    <p className="text-muted mb-0 text-truncate">Vehicle</p>
                    <h3 className="text-dark mt-1 mb-0">{staticData?.data?.totalVehicles}</h3>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Col>
      <Col sm={6}>
        <Row>
          <Col xs={12}>
            <div className="alert alert-success text-truncate mb-3" role="alert">
              Revenue Analytics
            </div>
          </Col>
          <Col md={12}>
            <Card className="overflow-hidden">
              <CardBody>
                <Row>
                  <Col xs={6}>
                    <div className="avatar-md bg-soft-success rounded  flex-centered">
                      <IconifyIcon icon="solar:wallet-line-duotone" className=" fs-24 text-primary" />
                    </div>
                  </Col>
                  <Col xs={6} className="text-end">
                    <p className="text-muted mb-0 text-truncate">Revenue</p>
                    <h3 className="text-dark mt-1 mb-0">{staticData?.data?.totalRevenue}</h3>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>

        </Row>
      </Col>
      <Col xxl={12}>
        <Row>
          <Col xs={12}>
            <div className="alert alert-secondary text-truncate mb-3" role="alert">
              Trip Percentage Analytics
            </div>
          </Col>
          <Col md={4}>
            <Card className="overflow-hidden">
              <CardBody>
                <Row>
                  <Col xs={6}>
                    <div className="avatar-md bg-soft-secondary rounded  flex-centered">
                      <IconifyIcon icon="solar:bookmark-circle-line-duotone" className=" fs-24 text-primary" />
                    </div>
                  </Col>
                  <Col xs={6} className="text-end">
                    <p className="text-muted mb-0 text-truncate">Cancelled Percentage</p>
                    <h3 className="text-dark mt-1 mb-0">{staticData?.data?.cancelledTripsPercent}</h3>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="overflow-hidden">
              <CardBody>
                <Row>
                  <Col xs={6}>
                    <div className="avatar-md bg-soft-secondary rounded  flex-centered">
                      <IconifyIcon icon="solar:bookmark-circle-line-duotone" className=" fs-24 text-primary" />
                    </div>
                  </Col>
                  <Col xs={6} className="text-end">
                    <p className="text-muted mb-0 text-truncate">Ongoing Percentage</p>
                    <h3 className="text-dark mt-1 mb-0">{staticData?.data?.ongoingTripsPercent}</h3>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="overflow-hidden">
              <CardBody>
                <Row>
                  <Col xs={6}>
                    <div className="avatar-md bg-soft-secondary rounded  flex-centered">
                      <IconifyIcon icon="solar:bookmark-circle-line-duotone" className=" fs-24 text-primary" />
                    </div>
                  </Col>
                  <Col xs={6} className="text-end">
                    <p className="text-muted mb-0 text-truncate">Completed Percentage</p>
                    <h3 className="text-dark mt-1 mb-0">{staticData?.data?.completedTripsPercent}</h3>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Col>
      <Col xs={6}>
        <Card>
          <div className="w-full bg-white rounded-2xl p-4 shadow">
            <div className="d-flex justify-content-center justify-content-between mb-4">
              <h3 className="text-xl font-semibold">Revenue</h3>
              <select className="border p-2 rounded-md" value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="alltime">All Time</option>
                <option value="month">Month</option>
                <option value="last7days">Week</option>
                <option value="today">Today</option>
              </select>
            </div>

            <ReactApexChart
              options={chartOptions}
              series={[revenueData?.data?.totalRevenue || 0, revenueData?.data?.averageRevenue || 0]}
              type="pie"
              height={320}
            />
          </div>
        </Card>
      </Col>
    </>
  )
}
export default Stats
