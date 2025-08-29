
import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardImg,
  CardBody,
  CardTitle,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "reactstrap";


import "bootstrap/dist/css/bootstrap.min.css";
import "../css/tab.css"; // Import the custom CSS file
import DateRangeReport from "./daterangereport";

import UserDetailReport from "./UserDetailReport";

import QuantityReport from './quantityReport'

const Tabreports = () => {
 

  const [modalQuantity,setModalQuantity] = useState(false);
  const [modalProduct,setModalProduct] = useState(false);
  const [modalTag,setModalTag] = useState(false);

 
const toggleModalQuantity = () => setModalQuantity(!modalQuantity);
const toggleModalProduct = () => setModalProduct(!modalProduct);
const toggleModalTag = () => setModalTag(!modalTag);

  

  return (
    <Container>
     

      <Row>
        {/* Quantity Wise Allocation */}
        <Col md="6" onClick={toggleModalQuantity}>
          <Card
            className="clickable-card"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
            }}
          >
            <CardBody>
             Quantity Wise Allocation
            </CardBody>

           
          </Card>
        </Col>

        {/*ProductWise Tag Allocation */}
        <Col md="6" onClick={toggleModalProduct}>
          <Card
            className="clickable-card"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
            }}
          >
            <CardBody>
              ProductWise Tag Allocation
            </CardBody>

           
          </Card>
        </Col>
      </Row>


      <Row>
        {/* Tag Allocation */}
        <Col md="6" onClick={toggleModalTag}>
          <Card
            className="clickable-card"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
            }}
          >
            <CardBody >
             Tag Allocation
            </CardBody>

           
          </Card>
        </Col>

        
        <Col md="6" onClick={toggleModalTag}>
          {/* <Card
            className="clickable-card"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
            }}
          >
            <CardBody>
              <CardTitle tag="h4" style={{ fontWeight: "800" }}>
                ProductWise Tag Allocation
              </CardTitle>
            </CardBody>

           
          </Card> */}
        </Col>
      </Row>

     

      {/* Modal For Quantity Wise Allocation  */}
      <Modal
        isOpen={modalQuantity}
        toggle={toggleModalQuantity}
        size="lg"
        className="modal-right custom-width"
      >
        <ModalHeader toggle={toggleModalQuantity}>Quantity Wise Allocation</ModalHeader>
        <ModalBody>
          <QuantityReport />
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModalQuantity}>
            Close
          </Button>
        </ModalFooter>
      </Modal>

      {/* ProductWise Tag Allocation */}

      <Modal
        isOpen={modalProduct}
        toggle={toggleModalProduct}
        size="lg"
        className="modal-right custom-width"
      >
        <ModalHeader toggle={toggleModalProduct}>ProductWise Tag Allocation</ModalHeader>
        <ModalBody>
          <UserDetailReport />
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModalProduct}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
      

       {/* Tag Allocation*/}

      <Modal
        isOpen={modalTag}
        toggle={toggleModalTag}
        size="lg"
        className="modal-right custom-width"
      >
        <ModalHeader toggle={toggleModalTag}>Tag Allocation</ModalHeader>
        <ModalBody>
          <UserDetailReport />
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModalTag}>
            Close
          </Button>
        </ModalFooter>
      </Modal>

    
    </Container>
  );
};

export default Tabreports;
