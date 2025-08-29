import React, { useState } from 'react';
import { Container, Row, Col, CardImg, CardBody, CardTitle, Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Pass from './pass';
import PassValidReport from './PassValidReport';

import p1 from '../../../assets/images/penalty1.mp4';
import p2 from '../../../assets/images/pass1.mp4';
import p3 from '../../../assets/images/p4.mp4'; // Add your video for valid report

import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/tab.css';
import Card from "@mui/material/Card";

// Argon Dashboard 2 MUI components
import ArgonBox from "components/ArgonBox";
import ArgonTypography from "components/ArgonTypography";

const Tabpass = () => {
    const [modalPanelty, setModalPanelty] = useState(false);
    const [modalPass, setModalPass] = useState(false);
    const [modalPassValidReport, setModalPassValidReport] = useState(false);
    const [modalPassMonthlyReport, setModalPassMonthlyReport] = useState(false);

    const toggleModalPanelty = () => setModalPanelty(!modalPanelty);
    const toggleModalPass = () => setModalPass(!modalPass);
    const toggleModalPassValidReport = () => setModalPassValidReport(!modalPassValidReport);
    const toggleModalPassMonthlyReport = () => setModalPassMonthlyReport(!modalPassMonthlyReport);

    return (
       
                 
      <Container>
      <Row>
        {/* Pass card */}
        <Col md="6" onClick={toggleModalPass}>
          <Card className="clickable-card" style={{ boxShadow: 'rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px' }}>
            <CardBody>
              <CardTitle tag="h4" style={{ fontWeight: '800', marginLeft: "20px", marginTop: "20px" }}>Pass</CardTitle>
            </CardBody>
            <div className="video-container">
              <video width="100%" height="100%" autoPlay loop muted>
                <source src={p2} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </Card>
        </Col>
    
        {/* Pass Valid Report card */}
        <Col md="6" onClick={toggleModalPassValidReport}>
          <Card className="clickable-card" style={{ boxShadow: 'rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px' }}>
            <CardBody>
              <CardTitle tag="h4" style={{ fontWeight: '800', marginLeft: "20px", marginTop: "20px" }}>Pass Valid Report</CardTitle>
            </CardBody>
            <div className="video-container">
              <video width="100%" height="100%" autoPlay loop muted>
                <source src={p3} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </Card>
        </Col>
      </Row>
    
      {/* Add this: Modal for Pass */}
      <Modal isOpen={modalPass} toggle={toggleModalPass} size="lg">
        <ModalHeader toggle={toggleModalPass}>Pass</ModalHeader>
        <ModalBody>
          <Pass />
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModalPass}>Close</Button>
        </ModalFooter>
      </Modal>
      {/* Modal for Pass Valid Report */}
<Modal isOpen={modalPassValidReport} toggle={toggleModalPassValidReport} size="lg">
  <ModalHeader toggle={toggleModalPassValidReport}>Pass Valid Report</ModalHeader>
  <ModalBody>
    <PassValidReport />
  </ModalBody>
  <ModalFooter>
    <Button color="secondary" onClick={toggleModalPassValidReport}>Close</Button>
  </ModalFooter>
</Modal>

    </Container>
    
                         
    );
};

export default Tabpass;