import React, { useState } from 'react';
import { Container, Row, Col, CardBody, CardTitle, Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Panelty from './Panelty';
import PaneltyReport from './PaneltyReport'; // You'll need to create this component
import p1 from '../../../assets/images/penalty1.mp4';
import p2 from '../../../assets/images/paneltym.mp4'; // Add your video for penalty report
import 'bootstrap/dist/css/bootstrap.min.css';
import '../css/tab.css';
import Card from "@mui/material/Card";



const Tabpanelty = () => {
  const [modalPanelty, setModalPanelty] = useState(false);
  const [modalPaneltyReport, setModalPaneltyReport] = useState(false);

  const toggleModalPanelty = () => setModalPanelty(!modalPanelty);
  const toggleModalPaneltyReport = () => setModalPaneltyReport(!modalPaneltyReport);

  return (
   
            <Container>
              <Row>
                {/* Penalty card */}
                <Col md="6" onClick={toggleModalPanelty}>
                  <Card className="clickable-card" style={{ boxShadow: 'rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px' }}>
                    <CardBody>
                      <CardTitle tag="h4" style={{ fontWeight: '800', marginLeft: "20px", marginTop: "20px" }}>Penalty</CardTitle>
                    </CardBody>
                    <div className="video-container">
                      <video width="100%" height="100%" autoPlay loop muted>
                        <source src={p1} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </Card>
                </Col>

                {/* Penalty Report card */}
                {/* <Col md="6" onClick={toggleModalPaneltyReport}>
                  <Card className="clickable-card" style={{ boxShadow: 'rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px' }}>
                    <CardBody>
                      <CardTitle tag="h4" style={{ fontWeight: '800', marginLeft: "20px", marginTop: "20px" }}>Penalty Report</CardTitle>
                    </CardBody>
                    <div className="video-container">
                      <video width="100%" height="100%" autoPlay loop muted>
                        <source src={p2} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </Card>
                </Col> */}
              </Row>

              {/* Modal for Penalty */}
              <Modal isOpen={modalPanelty} toggle={toggleModalPanelty} size="lg" centered>
                <ModalHeader toggle={toggleModalPanelty}>Penalty</ModalHeader>
                <ModalBody>
                  <Panelty />
                </ModalBody>
                <ModalFooter>
                  <Button color="secondary" onClick={toggleModalPanelty}>Close</Button>
                </ModalFooter>
              </Modal>

              {/* Modal for Penalty Report */}
              <Modal isOpen={modalPaneltyReport} toggle={toggleModalPaneltyReport} size="lg" centered>
                <ModalHeader toggle={toggleModalPaneltyReport}>Penalty Report</ModalHeader>
                <ModalBody>
                  <PaneltyReport />
                </ModalBody>
                <ModalFooter>
                  <Button color="secondary" onClick={toggleModalPaneltyReport}>Close</Button>
                </ModalFooter>
              </Modal>
            </Container>
   
  );
};

export default Tabpanelty;