import React, { useState } from "react";
import {
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  CardImg,
} from "reactstrap";
import VehicleIn from "./vehiclein"; // Import the VehicleIn component
import VehicleOut from "./vehicleout"; // Import the VehicleOut component
import reprint from "../../../assets/images/reprint.mp4";
import vin from "../../../assets/images/In.mp4";
import parking from "../../../assets/images/Out.mp4";
import Reprint from "./Reprint";
import UserWiseReport from "./UserDetailReport";

import Reportsale from "./getUserDetailsCountReport";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/tab.css"; // Import the custom CSS file
import { Container } from "react-bootstrap";
import in2 from "../../../assets/images/in2.jpg";
import out from "../../../assets/images/out2.jpg";
import GetUserDetailsCountReport from "./getUserDetailsCountReport";
import UserDetailReport from "./UserDetailReport";
import sale from "../../../assets/images/sale.mp4";
import userDetailReport from "../../../assets/images/userwiseDetailReport.mp4";


const Tabsnew = () => {
  const [modalIn, setModalIn] = useState(false);
  const [modalOut, setModalOut] = useState(false);
  const [modalReprint, setModalReprint] = useState(false);
  const [modalUserwise, setModalUserwise] = useState(false);
  const [modalSitewise, setModalSitewise] = useState(false);
  const [modalSales, setModalSales] = useState(false);
  
  const toggleModalIn = () => setModalIn(!modalIn);
  const toggleModalOut = () => setModalOut(!modalOut);
  const toggleModalReprint = () => setModalReprint(!modalReprint);
  const toggleModalUserwise = () => setModalUserwise(!modalUserwise);
  const toggleModalSitewise = () => setModalSitewise(!modalSitewise);
  const toggleModalSales = () => setModalSales(!modalSales);
  return (
    <Container>
      <Row>
        {/* Vehicle In card */}
        <Col md="6" onClick={toggleModalIn}>
          <Card
            className="clickable-card"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
            }}
          >
            <CardBody>
              <CardTitle tag="h4" style={{ fontWeight: "800" }}>
                Vehicle In
              </CardTitle>
            </CardBody>
            {/* <CardImg className='cimg' top width="100%" height="330px" src={in2} alt="User Wise Reports" /> */}
            <div className="video-container">
              <video width="100%" height="100%" autoPlay loop muted>
                <source src={vin} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </Card>
        </Col>

        {/* Vehicle Out card */}
        <Col md="6" onClick={toggleModalOut}>
          <Card
            className="clickable-card"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
            }}
          >
            <CardBody>
              <CardTitle tag="h4" style={{ fontWeight: "800" }}>
                Vehicle Out
              </CardTitle>
            </CardBody>
            {/* <CardImg className='cimg' top width="100%" height="330px" src={out} alt="User Wise Reports" /> */}
            <div className="video-container">
              <video width="100%" height="100%" autoPlay loop muted>
                <source src={parking} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </Card>
        </Col>
      </Row>

      <Row>
        {/* sale (userwise) */}
        <Col md="6" onClick={toggleModalSales}>
          <Card
            className="clickable-card"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
            }}
          >
            <CardBody>
              <CardTitle tag="h4" style={{ fontWeight: "800" }}>
                User Sale Report
              </CardTitle>
            </CardBody>
            {/* <CardImg top className='cimg' width="100%" height="330px" src={p1} alt="Sales" /> */}
            <div className="video-container">
              <video width="100%" height="100%" autoPlay loop muted>
                <source src={sale} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </Card>
        </Col>

        {/* userwise details  */}
        <Col md="6" onClick={toggleModalUserwise}>
          <Card
            className="clickable-card"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
            }}
          >
            <CardBody>
              <CardTitle tag="h4" style={{ fontWeight: "800" }}>
                User Detail Report
              </CardTitle>
            </CardBody>
            {/* <CardImg className='cimg' top width="100%" height="330px" src={p5} alt="User Wise Reports" /> */}
            <div className="video-container">
              <video width="100%" height="100%" autoPlay loop muted>
                <source src={userDetailReport} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </Card>
        </Col>
      </Row>

      <Row>
        {/* Reprint  */}
        <Col md="6" onClick={toggleModalReprint}>
          <Card
            className="clickable-card"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
            }}
          >
            <CardBody>
              <CardTitle tag="h4" style={{ fontWeight: "800" }}>
                Reprint
              </CardTitle>
            </CardBody>
            {/* <CardImg className='cimg' top width="100%" height="330px" src={p5} alt="User Wise Reports" /> */}
            <div className="video-container">
              <video width="100%" height="100%" autoPlay loop muted>
                <source src={reprint} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </Card>
        </Col>

        <Col md="6"></Col>
      </Row>



      {/* Modal for Vehicle In form */}
      <Modal isOpen={modalIn} toggle={toggleModalIn} size="lg" className="modal-right custom-width">
        <ModalHeader toggle={toggleModalIn}>Vehicle In</ModalHeader>
        <ModalBody>
          <VehicleIn />
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModalIn}>
            Close
          </Button>
        </ModalFooter>
      </Modal>

      {/* vehicle out  */}
      <Modal
        isOpen={modalOut}
        toggle={toggleModalOut}
        size="lg"
        className="modal-right custom-width"
      >
        <ModalHeader toggle={toggleModalOut}>Vehicle Out</ModalHeader>
        <ModalBody>
          <VehicleOut />
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModalOut}>
            Close
          </Button>
        </ModalFooter>
      </Modal>

      {/* Modal for Reprint */}
      <Modal
        isOpen={modalReprint}
        toggle={toggleModalSitewise}
        size="lg"
        className="modal-right custom-width"
      >
        <ModalHeader toggle={toggleModalReprint}>Reprint</ModalHeader>
        <ModalBody>
          <Reprint />
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModalReprint}>
            Close
          </Button>
        </ModalFooter>
      </Modal>

      {/* User Sale Report */}
      <Modal
        isOpen={modalSales}
        toggle={toggleModalSales}
        size="lg"
        className="modal-left custom-width"
      >
        <ModalHeader toggle={toggleModalSales}>Sales</ModalHeader>
        <ModalBody>
          <Reportsale />
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModalSales}>
            Close
          </Button>
        </ModalFooter>
      </Modal>

      {/* User Wise Details Reports */}
      <Modal
        isOpen={modalUserwise}
        toggle={toggleModalUserwise}
        size="lg"
        className="modal-right custom-width"
      >
        <ModalHeader toggle={toggleModalUserwise}>User Detail Reports</ModalHeader>
        <ModalBody>
          <UserDetailReport />
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModalUserwise}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </Container>
  );
};

export default Tabsnew;
