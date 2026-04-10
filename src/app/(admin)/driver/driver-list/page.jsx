import { Col, Row } from 'react-bootstrap'
import DriverList from './Components/DriverList'
import PageTItle from '@/components/PageTItle'
export const metadata = {
  title: 'Driver List',
}
const GenreListPage = () => {
  return (
    <>
      <PageTItle title="DRIVER LIST" />
      <Row>
        <Col xl={12}>
          <DriverList />
        </Col>
      </Row>
    </>
  )
}
export default GenreListPage
