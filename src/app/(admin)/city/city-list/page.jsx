import { Col, Row } from 'react-bootstrap'
import CityList from './Components/CityList'
import PageTItle from '@/components/PageTItle'
export const metadata = {
  title: 'City List',
}
const CityListPage = () => {
  return (
    <>
      <PageTItle title="CITY LIST" />
      <Row>
        <Col xl={12}>
          <CityList />
        </Col>
      </Row>
    </>
  )
}
export default CityListPage
