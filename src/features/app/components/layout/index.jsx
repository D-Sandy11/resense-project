import { Row, Col } from "antd";
import { Outlet, Navigate } from "react-router-dom";

import SideBar from "features/app/components/sidebar";

const Layout = () => {
  const isLoggedIn = true;

  if (!isLoggedIn) {
    return <Navigate to="/" replace={true} />;
  }

  return (
    <Row>
      <Col sm={3}>
        <SideBar />
      </Col>
      <Col sm={21}>
        <Outlet />
      </Col>
    </Row>
  );
};

export default Layout;
