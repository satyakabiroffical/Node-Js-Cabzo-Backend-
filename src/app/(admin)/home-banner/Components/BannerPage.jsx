'use client'

import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image from 'next/image'
import { Autoplay, EffectCreative, EffectFade, EffectFlip, Mousewheel, Navigation, Pagination, Scrollbar } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

// styles
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/effect-flip'
import 'swiper/css/mousewheel'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import ComponentContainerCard from '@/components/ComponentContainerCard'
import { Card, CardHeader, CardTitle, Col, Container, Row, Spinner } from 'react-bootstrap'
import { useGetBannerQuery, useDeleteBannerMutation } from '@/lib/api'
import BannerForm from './BannerForm'
import useToggle from '@/hooks/useToggle'
import { useState } from 'react'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const BannerPage = () => {
  const { data: bannerData, isLoading } = useGetBannerQuery()
  const { isTrue, toggle } = useToggle()
  const [isUpdate, setIsUpdate] = useState(false)
  const [currentData, setCurrentData] = useState(null)
  const [order, setOrder] = useState(null)

  const [deleteBanner] = useDeleteBannerMutation()

  const handleDelete = async (Id) => {
    try {
      const res = await deleteBanner({
        bannerId: Id,
      }).unwrap()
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
      console.log(error, 'banner delete error')
      toast.error(error?.data?.message, {
        position: 'top-right',
        autoClose: 5000,
        closeButton: false,
      })
    }
  }

  return (
    <>
      {isLoading || !bannerData ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '90vh' }}>
          <Spinner />
        </div>
      ) : (
        <Card>
          <CardHeader className="d-flex justify-content-between align-items-center gap-1">
            <CardTitle as={'h4'} className="flex-grow-1">
              All Banners
            </CardTitle>
            <div
              className="btn btn-sm btn-primary"
              onClick={() => {
                setIsUpdate(false)
                setOrder(bannerData?.data?.length + 1)
                toggle()
              }}>
              Add Banner
            </div>
          </CardHeader>
          <Container fluid className="py-4">
            <Row>
              <Col sm={12} xl={12}>
                <Row>
                  <Col sm={12} xl={12}>
                    <Swiper
                      className="rounded"
                      modules={[Autoplay, Pagination, EffectFade]}
                      loop
                      effect="fade"
                      autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                      }}
                      pagination={{
                        el: '.swiper-pagination',
                        clickable: true,
                      }}>
                      {bannerData?.data?.map((banner) => (
                        <SwiperSlide key={banner._id} style={{ height: '80vh' }}>
                          <div className="relative w-full h-full">
                            <Image
                              src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${banner.image}`}
                              alt="swiper-img"
                              fill
                              priority
                              className="object-cover"
                              sizes="100vw"
                            />
                          </div>

                          <div
                            className="d-flex justify-content-center align-items-center z-10 position-absolute bottom-0 gap-2"
                            style={{ width: '100%', marginBottom: '30px' }}>
                            <div
                              className="btn btn-sm btn-primary"
                              onClick={() => {
                                setIsUpdate(true)
                                setOrder(null)
                                setCurrentData(banner)
                                toggle()
                              }}>
                              Edit Banner
                            </div>
                            <div
                              className="btn btn-sm btn-primary"
                              onClick={() => {
                                handleDelete(banner._id)
                              }}>
                              Delete Banner
                            </div>
                          </div>
                        </SwiperSlide>
                      ))}

                      <div className="swiper-pagination" />
                    </Swiper>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Container>
          <BannerForm isUpdate={isUpdate} isTrue={isTrue} toggle={toggle} currentData={currentData} order={order} />
        </Card>
      )}
    </>
  )
}
export default BannerPage
