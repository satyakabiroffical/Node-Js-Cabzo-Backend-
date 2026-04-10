import { Col, Row } from 'react-bootstrap'
import BannerPage from './Components/BannerPage'
import PageTItle from '@/components/PageTItle'
export const metadata = {
  title: 'Home Banner',
}
const HomeBannerPage = () => {
  return (
    <>
      <PageTItle title="HOME BANNER SECTION" />
      <Row>
        <Col xl={12}>
          <BannerPage />
        </Col>
      </Row>
    </>
  )
}
export default HomeBannerPage
