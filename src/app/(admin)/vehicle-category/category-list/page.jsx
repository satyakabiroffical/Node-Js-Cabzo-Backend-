import { Col, Row } from 'react-bootstrap'
import CategoryList from './Components/CategoryList'
import PageTItle from '@/components/PageTItle'
export const metadata = {
  title: 'Vehicle Category List',
}
const CategoryListPage = () => {
  return (
    <>
      <PageTItle title="VEHICLE CATEGORY SECTION" />
      <Row>
        <Col xl={12}>
          <CategoryList />
        </Col>
      </Row>
    </>
  )
}
export default CategoryListPage
