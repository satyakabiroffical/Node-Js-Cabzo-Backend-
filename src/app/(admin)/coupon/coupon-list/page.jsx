import { Col, Row } from 'react-bootstrap'
import CouponList from './Components/CouponList'
import PageTItle from '@/components/PageTItle'
export const metadata = {
  title: 'Coupon List',
}
const CouponListPage = () => {
  return (
    <>
      <PageTItle title="COUPON LIST" />
      <Row>
        <Col xl={12}>
          <CouponList />
        </Col>
      </Row>
    </>
  )
}
export default CouponListPage
