import { Col, Row } from 'react-bootstrap'
import VehicleList from './Components/VehicleList'
import PageTItle from '@/components/PageTItle'
export const metadata = {
  title: 'Vehicle List',
}
const VehicleListPage = () => {
  return (
    <>
      <PageTItle title="VEHICLE SECTION" />
      <Row>
        <Col xl={12}>
          <VehicleList />
        </Col>
      </Row>
    </>
  )
}
export default VehicleListPage
