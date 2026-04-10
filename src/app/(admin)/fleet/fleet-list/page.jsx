import { Col, Row } from 'react-bootstrap'
import FleetList from './Components/FleetList'
import PageTItle from '@/components/PageTItle'
export const metadata = {
  title: 'Fleet List',
}
const FleetListPage = () => {
  return (
    <>
      <PageTItle title="FLEET LIST" />
      <Row>
        <Col xl={12}>
          <FleetList />
        </Col>
      </Row>
    </>
  )
}
export default FleetListPage
