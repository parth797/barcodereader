
import React, { useState, useEffect, useRef } from "react";
import {
  Button,
  Input,
  Container,
  Row,
  Col,
  FormGroup,
  Label,
  Card,
  CardBody,
  CardTitle,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import axios from "axios";
import successgif from "../../../assets/images/succsessful2.gif";
import "../../../assets/css/successgif.css";
import mplus from "../../../assets/images/mplus.png";
import { useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';

const VehicleIn = () => {
  // State variables
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [selectedVehicleType, setSelectedVehicleType] = useState(null);
  const [success, setSuccess] = useState(false);
  const [modal, setModal] = useState(false);
  const [duplicateModal, setDuplicateModal] = useState(false);
  const [vehicleDetails, setVehicleDetails] = useState({});
  const [loading, setLoading] = useState(false);
  const [issuerName, setIssuerName] = useState("");
  const [showIssuerInput, setShowIssuerInput] = useState(false);
  const [organizations, setOrganizations] = useState([]);
  const [selectedOrganization, setSelectedOrganization] = useState(null);
  const [paymentModes, setPaymentModes] = useState([]);
  const [selectedPaymentMode, setSelectedPaymentMode] = useState('');
  const [paymentTypes, setPaymentTypes] = useState({});
  const [paymentTypeIDs, setPaymentTypeIDs] = useState({});
  const [selectedPaymentType, setSelectedPaymentType] = useState('');
  const [logoSrc, setLogoSrc] = useState(null);
  const [companyName, setCompanyName] = useState("");
  const [vehicleData, setVehicleData] = useState([]);
  const [showPaymentSection, setShowPaymentSection] = useState(false);
  const [showSuccessGif, setShowSuccessGif] = useState(false);
  const [parkingInDisabled, setParkingInDisabled] = useState(false);
  const [formError, setFormError] = useState("");

  const receiptRef = useRef(null);
  const duplicateReceiptRef = useRef(null);
  const navigate = useNavigate();
  

  // Fetch payment types
  useEffect(() => {
    const fetchPaymentTypes = async () => {
      try {
        const response = await axios.post('/newapi/AppServerCall/getPaymentTypes', null, {
          params: {
            imei: sessionStorage.getItem('IMEI'),
            emailID: sessionStorage.getItem('Email'),
            password: sessionStorage.getItem('Password'),
            token: sessionStorage.getItem('Token'),
            siteId: sessionStorage.getItem('SiteId')
          }
        });

        if (response.data?.Data?.Plist) {
          const modes = response.data.Data.Plist.map((item) => item.PaymentMode);
          const types = response.data.Data.Plist.reduce((acc, item) => {
            acc[item.PaymentMode] = item.PaymentType;
            return acc;
          }, {});

          const typeIDs = response.data.Data.Plist.reduce((acc, item) => {
            acc[item.PaymentMode] = item.idPayment;
            return acc;
          }, {});

          setPaymentModes(modes);
          setPaymentTypes(types);
          setPaymentTypeIDs(typeIDs);
        }
      } catch (error) {
        console.error('Error fetching Payment Modes:', error);
      }
    };

    fetchPaymentTypes();
  }, []);

  // ANPR handler
  const handleANPRClick = async () => {
    try {
      const response = await axios.post("/newapi/AppServerCall/getVehicleNumberFromANPRCamera", null, {
        params: {
          imei: sessionStorage.getItem("IMEI"),
          emailID: sessionStorage.getItem("Email"),
          password: sessionStorage.getItem("Password"),
          token: sessionStorage.getItem("Token"),
          siteId: sessionStorage.getItem("SiteId"),
          userid: sessionStorage.getItem("IdCustomer"),
          sitelanid: sessionStorage.getItem("sitelaneid"),
          anprid: sessionStorage.getItem("anprid"),
        },
      });

      if (response.data && response.data.Data) {
        setVehicleNumber(response.data.Data);
      }
    } catch (error) {
      console.error("Error fetching ANPR data:", error);
    }
  };

  // Navigation handlers
  const handlePassClick = () => navigate('/sales');
  const handlePenaltyClick = () => navigate('/sales');

  // Fetch vehicle types
  useEffect(() => {
    const fetchVehicleTypes = async () => {
      try {
        const response = await axios.post("/newapi/AppServerCall/getVehicleTypes", null, {
          params: {
            imei: sessionStorage.getItem("IMEI"),
            emailID: sessionStorage.getItem("Email"),
            password: sessionStorage.getItem("Password"),
            token: sessionStorage.getItem("Token"),
            siteId: sessionStorage.getItem("SiteId"),
          },
        });

        if (response.data?.Data?.list) {
          setVehicleTypes(response.data.Data.list);
        }
      } catch (error) {
        console.error("Error fetching vehicle types:", error);
      }
    };

    fetchVehicleTypes();
  }, []);

// Fetch organizations
const fetchOrganizations = async () => {
  try {
    const params = {
      imei: sessionStorage.getItem("IMEI"),
      emailID: sessionStorage.getItem("Email"),
      password: sessionStorage.getItem("Password"),
      token: sessionStorage.getItem("Token"),
      siteId: sessionStorage.getItem("SiteId")
    };

    console.log("Sending request with params:", params);

    const response = await axios.post("/newapi/AppServerCall/getOrgPassList", null, {
      params
    });

    console.log("API response:", response);

    if (response.data?.ShResult === 100 && response.data?.Data?.list) {
      console.log("Fetched organizations list:", response.data.Data.list);
      setOrganizations(response.data.Data.list);
    } else {
      console.warn("Unexpected response structure or ShResult not 100:", response.data);
    }
  } catch (error) {
    console.error("API request failed:", error);
  }
};

useEffect(() => {
  fetchOrganizations();
}, []);


  // Vehicle type change handler
  const handleVehicleTypeChange = (e) => {
    const selectedType = vehicleTypes.find((type) => type.vehType === e.target.value);
    setVehicleType(e.target.value);
    setSelectedVehicleType(selectedType);

    if (selectedType?.vehType.includes("FOC")) {
      setShowIssuerInput(true);
    } else {
      setShowIssuerInput(false);
      setIssuerName("");
    }
  };

  // Payment mode change handler
  const handlePaymentModeChange = (e) => {
    const mode = e.target.value;
    setSelectedPaymentMode(mode);
    setSelectedPaymentType(paymentTypes[mode] || '');
  };

  const [showModal, setShowModal] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleFastTagClick = async () => {
    const siteId = sessionStorage.getItem("SiteId");
    const siteLaneId = sessionStorage.getItem("sitelaneid");
  
    if (!siteId || !siteLaneId) {
      setStatusMessage("⚠️ Missing login/session parameters.");
      setShowModal(true);
      return;
    }
  
    try {
      const response = await axios.post("/newapi/AppServerCall/GetEPCbySN", null, {
        params: {
          SiteID: siteId,
          SiteLaneID: siteLaneId,
        },
      });
  
      const { ShResult, Message } = response.data;
  
      if (ShResult === 117 && Message?.toLowerCase().includes("valid")) {
        setStatusMessage("✅ FastTag Valid");
      } else if (ShResult === 101 || Message?.toLowerCase().includes("not found")) {
        setStatusMessage("❌ FastTag Invalid");
      } else {
        setStatusMessage(`⚠️ FastTag Error: ${Message || "Unknown response"}`);
      }
    } catch (error) {
      console.error("FastTag API error:", error);
      setStatusMessage("⚠️ FastTag Error: Could not fetch data.");
    }
  
    setShowModal(true);
  };




  const printReceipt = () => {
    const printWindow = window.open("", "", "width=800,height=600");
    printWindow.document.open();
    printWindow.document.write(`
      <html>
        <head>
          <title>Print Receipt</title>
          <style>
            .receipt {
              text-align: center;
            }
            .center-image {
              display: block;
              margin: 0 auto;
            }
            .receipt-description {
              display: flex;
              flex-direction: column;
              align-items: center;
              margin-bottom: 10px;
              margin: 10px 0 1px 0;
            }
            .receipt-description p {
              font-size: 12px;
              margin: 5px 0 1px 0;
              line-height: 1.1;
              color: #555;
            }
            .receipt-item p {
              font-size: 12px;
              margin: 1px 0;
              line-height: 1.1;
              white-space: nowrap;
            }
            .receipt-title {
              font-size: 14px;
              margin: 10px 0;
              text-align: center;
              border-bottom: 1px solid #000;
              padding-bottom: 5px;
            }
            .receipt-footer {
              font-size: 5px;
              line-height: 1.1;
              color: #555;
              font-family: Arial;
            }
          </style>
        </head>
        <body>
          ${receiptRef.current.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();

    // Listen for the afterprint event to close the window
    printWindow.addEventListener("afterprint", () => {
      printWindow.close();
      console.log("First print completed. Closing first modal and opening duplicate modal.");
      setModal(false); // Close the first modal
      setTimeout(() => {
        setDuplicateModal(true); // Open the duplicate modal after a delay
      }, 1000);
    });

    // Trigger the print dialog
    printWindow.print();
  };



  const [paymentStatus, setPaymentStatus] = useState(null); // null, 'processing', 'checking', 'success', 'failed'
  const [paymentError, setPaymentError] = useState('');
  const [receiptNumber, setReceiptNumber] = useState(null);
  const [lastSuccessMessage, setLastSuccessMessage] = useState(''); // New state to hold persistent message
  
  const [checkedInVehicleData, setCheckedInVehicleData] = useState(null); // New state

const handleSubmit = async () => {
  console.log("handleSubmit triggered");

  if (loading) return;

  // Validate inputs
  if (!selectedVehicleType || !vehicleNumber) {
    setFormError("Please select vehicle type and enter vehicle number.");
    return;
  }
  setFormError("");
  setLoading(true);

  try {
    const token = sessionStorage.getItem('Token');
    const storedSession = {
      imei: sessionStorage.getItem("IMEI"),
      emailID: sessionStorage.getItem("Email"),
      password: sessionStorage.getItem("Password"),
      token: token,
      rateId: selectedVehicleType.idRate,
      vehNo: vehicleNumber,
      siteId: sessionStorage.getItem("SiteId"),
      deviceId: sessionStorage.getItem("DeviceId"),
      userId: sessionStorage.getItem("IdCustomer"),
      rate: selectedVehicleType.rate,
      vehTypeId: selectedVehicleType.vehTypeId,
      sitelaneId: sessionStorage.getItem("sitelaneid"),
      anprid: sessionStorage.getItem("anprid"),
      isPrepaid: sessionStorage.getItem("SiteType") === "True" ? 1 : 0,
      paymenttype: selectedPaymentType,
      paymentmode: selectedPaymentMode,
      vehType: selectedVehicleType.vehType,
      issuerName: showIssuerInput ? issuerName : "",
      Orgname: selectedOrganization?.OrgName || "",
      parameter1: selectedOrganization?.Parameter1 || "",
      parameter2: selectedOrganization?.Parameter2 || ""
    };

    const response = await axios.post("/newapi/AppServerCall/vehicleInRequest", null, {
      params: storedSession,
    });

    if (response.data?.ShResult === 100) {
      const data = response.data.Data;
      setVehicleDetails(data);
      setCheckedInVehicleData(data);

      const responseRate = parseFloat(data.rate || 0);

      if (responseRate === 0) {
        console.log("Zero rate detected - auto setting payment mode to Cash");
        setSelectedPaymentMode("Cash"); // Force cash
        setShowPaymentSection(true); // Still show section but no dropdown
      } else if (sessionStorage.getItem('SiteType') === "True") {
        setShowPaymentSection(true);
        setParkingInDisabled(true);
      } else {
        setShowPaymentSection(true);
      }

    } else {
      throw new Error(response.data?.Message || "Vehicle check-in failed");
    }
  } catch (error) {
    alert(`Error: ${error.message}`);
  } finally {
    setLoading(false);
  }
};


const handlePaymentAndPrint = async () => {
  setLoading(true);
  setPaymentStatus('processing');
  setPaymentError('');

  try {
    const vehicleData = checkedInVehicleData;
    if (!vehicleData) throw new Error('Vehicle data not available');

    const responseRate = parseFloat(vehicleData.rate || 0);
    const token = sessionStorage.getItem('Token');
    const cashPaymentTypeID = paymentTypeIDs["Cash"];

    // If rate = 0 → Auto cash payment
    if (responseRate === 0) {
      console.log("Zero rate → Auto cash payment");

      const paymentResponse = await axios.post('/newapi/AppServerCall/submitResponse', null, {
        params: {
          token,
          ReceiptNo: vehicleData.receiptNumber,
          CauseType: 'IN',
          ReceiptType: 'receipt',
          paymenttypeID: cashPaymentTypeID,
        }
      });

      if (paymentResponse.data?.Message?.includes("Transaction Response")) {
        setPaymentStatus('success');
        setModal(true);
        resetForm();
      } else {
        throw new Error(paymentResponse.data?.Message || "Cash payment failed");
      }
      return;
    }

    // If rate > 0 → require selected payment mode
    if (!selectedPaymentMode) {
      setPaymentStatus('failed');
      setPaymentError('Please select payment mode');
      return;
    }

    const paymentTypeID = paymentTypeIDs[selectedPaymentMode];
    const paymentResponse = await axios.post('/newapi/AppServerCall/submitResponse', null, {
      params: {
        token,
        ReceiptNo: vehicleData.receiptNumber,
        CauseType: 'IN',
        ReceiptType: 'receipt',
        paymenttypeID: paymentTypeID,
      }
    });

    if (selectedPaymentMode === 'Cash') {
      if (paymentResponse.data?.Message?.includes("Transaction Response")) {
        setPaymentStatus('success');
        setModal(true);
        resetForm();
      } else {
        throw new Error(paymentResponse.data?.Message || "Cash payment failed");
      }
    } else {
      if (paymentResponse.data?.Message === 'Transaction Response Pending.......') {
        setPaymentStatus('checking');
        await checkTransactionStatus(vehicleData.receiptNumber, paymentTypeID);
      } else {
        throw new Error(paymentResponse.data?.Message || "Payment failed");
      }
    }

  } catch (error) {
    setPaymentStatus('failed');
    setPaymentError(error.message);
  } finally {
    setLoading(false);
  }
};


  // Update the checkTransactionStatus function
  const checkTransactionStatus = async (receiptNum, paymentTypeID) => {
    const token = sessionStorage.getItem('Token');
    const delay = 100;
  
    while (true) {
      try {
        const response = await axios.post('/newapi/AppServerCall/CheckTransactionStatus', null, {
          params: {
            ReceiptNum: receiptNum,
            token: token,
            paymenttypeID: paymentTypeID
          }
        });
  
        if (response.data?.TransMessage === "Successful") {
          setPaymentStatus('success');
          setLastSuccessMessage('Payment successful!');
          setModal(true);
          setTimeout(() => {
            resetForm();
          }, 2000);
          return;
        } else if (response.data?.TransMessage === "Pending") {
          await new Promise(resolve => setTimeout(resolve, delay));
        } else if (response.data?.TransMessage) {
          throw new Error(response.data.TransMessage);
        }
      } catch (error) {
        console.error('❗ Error while checking transaction status:', error);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  };
  

  const resetForm = () => {
    setTimeout(() => {
      setVehicleNumber('');
      setSelectedPaymentMode('');
      setSelectedPaymentType('');
      setSelectedOrganization(null);
      setIssuerName('');
      setShowIssuerInput(false);
      setVehicleType('');
      setSelectedVehicleType(null);
      setShowPaymentSection(false);
      setParkingInDisabled(false);
      setPaymentStatus(null);  
    }, 1000);
  };
  
  // Fetch company logo
  useEffect(() => {
    const fetchLogoData = async () => {
      try {
        const response = await axios.post('/newapi/AppServerCall/CompanyLogoDetails');
        if (response.data?.Data?.Companylist) {
          const company = response.data.Data.Companylist[0];
          const binaryData = new Uint8Array(company.BinaryDataForPrint);
          const blob = new Blob([binaryData], { type: 'image/png' });
          setLogoSrc(URL.createObjectURL(blob));
          setCompanyName(company.CompanyName);
        }
      } catch (error) {
        console.error('Error fetching company logo:', error);
      }
    };

    fetchLogoData();
  }, []);

  // Fetch vehicle data
  useEffect(() => {
    const fetchVehicleData = async () => {
      try {
        const response = await axios.post('/newapi/AppServerCall/GetVehicleCountTotalDataBySiteID', {
          imei: sessionStorage.getItem('IMEI'),
          emailID: sessionStorage.getItem('Email'),
          password: sessionStorage.getItem('Password'),
          token: sessionStorage.getItem('Token'),
          siteId: sessionStorage.getItem('SiteId'),
        });

        if (response.data?.Data?.VehicleCountlist) {
          setVehicleData(response.data.Data.VehicleCountlist);
        }
      } catch (error) {
        console.error('Error fetching vehicle data:', error);
      }
    };

    fetchVehicleData();
  }, []);

  return (
    <Container>
      <Row className="mt-2">
        {/* First Column - Vehicle Data Table */}
        <Col >


          <Container>
             <br></br>

            {vehicleData.length > 0 ? (

              <table className="table" style={{ width: '80%' }}>
                <thead>
                  <tr>
                    <th style={{ fontSize: '14px', textAlign: 'center' }}>Description</th>
                    <th style={{ fontSize: '14px', textAlign: 'center' }}>Two-Wheeler</th>
                    <th style={{ fontSize: '14px', textAlign: 'center' }}>Four-Wheeler</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicleData.length > 0 && (
                    <React.Fragment>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>Capacity</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>
                          {vehicleData.find((v) => v.VehType === '2 Wheeler')?.Capacity ?? '-'}
                        </td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>
                          {vehicleData.find((v) => v.VehType === '4 Wheeler')?.Capacity ?? '-'}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>In</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>
                          {vehicleData.find((v) => v.VehType === '2 Wheeler')?.enterBikeCount ?? '-'}
                        </td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>
                          {vehicleData.find((v) => v.VehType === '4 Wheeler')?.enterCarCount ?? '-'}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>Out</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>
                          {vehicleData.find((v) => v.VehType === '2 Wheeler')?.leaveBikeCount ?? '-'}
                        </td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>
                          {vehicleData.find((v) => v.VehType === '4 Wheeler')?.leaveCarCount ?? '-'}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>Stack</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>
                          {vehicleData.find((v) => v.VehType === '2 Wheeler')?.StackBikeCount ?? '-'}
                        </td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>
                          {vehicleData.find((v) => v.VehType === '4 Wheeler')?.StackCarCount ?? '-'}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center', fontWeight: 'bold' }}>Available</td>
                        <td style={{ fontSize: '12px', textAlign: 'center', fontWeight: 'bold' }}>
                          {vehicleData.find((v) => v.VehType === '2 Wheeler')?.AvailableBikeCount ?? '-'}
                        </td>
                        <td style={{ fontSize: '12px', textAlign: 'center', fontWeight: 'bold' }}>
                          {vehicleData.find((v) => v.VehType === '4 Wheeler')?.AvailableCarCount ?? '-'}
                        </td>
                      </tr>
                    </React.Fragment>
                  )}
                </tbody>
              </table>

            ) : (
              <h6 style={{ fontWeight: 'bold' }}>No vehicle count camera available.</h6>
            )}
            <br></br>
          </Container>


        </Col>

        {/* Second Column - Vehicle In Form */}
       
        <Col md={5}>
          {showSuccessGif && (
            <div className="success-overlay">
              <img src={successgif} alt="Success" className="success-gif" />
            </div>
          )}

          <Card className="formcard">
            <CardBody>
              <CardTitle tag="h6" className="cardt text-center">
                Vehicle In
              </CardTitle>
              
              <FormGroup>
                <Label for="vehicleType" style={{ fontSize: "15px",fontWeight:'bold' }}>Vehicle Type</Label>
                <Input
                  type="select"
                  name="vehicleType"
                  id="vehicleType"
                  style={{ fontSize: '14px' }} 
                  value={vehicleType}
                  onChange={handleVehicleTypeChange}
                >
                  <option value="" disabled>Select vehicle type</option>
                  {vehicleTypes.map((type) => (
                    <option key={type.idRate} value={type.vehType}>
                      {type.vehType}
                    </option>
                  ))}
                </Input>
              </FormGroup>

              {showIssuerInput && (
                <FormGroup>
                  <Label for="issuerName" style={{ fontSize: "15px",fontWeight:'bold' }}>Issuer Name</Label>
                  <Input
                    type="text"
                    name="issuerName"
                    id="issuerName"
                    style={{ fontSize: '14px' }} 
                    value={issuerName}
                    onChange={(e) => setIssuerName(e.target.value)}
                    placeholder="Enter Issuer Name"
                  />
                </FormGroup>
              )}

            

<Row>
                <Label for="vehicleNumber" style={{ fontSize: '16px' }}>Vehicle Number</Label>

                <Col md={12}>
                  <FormGroup>
                    <Input
                      type="text"
                      id="vehicleNumber"
                      value={vehicleNumber}
                      onChange={(e) => setVehicleNumber(e.target.value)}
                      placeholder="Enter vehicle number"
                      style={{ fontSize: "16px" }} />
                  </FormGroup>
                </Col>
                </Row>
                <Row>
                <Col md={6}  className="d-flex justify-content-center ">
                  <Button
                    type="button"
                    className="btn btn-danger w-100"
                    onClick={handleANPRClick}
                    style={{ height: "45px" }}
                  >
                    ANPR
                  </Button>
                </Col>

                <Col md={6}  className="d-flex justify-content-center ">
                  <Button
                    type="button"
                    className="btn btn-success w-100"
                    onClick={handleFastTagClick}
                    style={{ height: "45px" }}
                  >
                    FastTag
                  </Button>
                </Col>
          

               {/* FastTag Status Message */}
               {statusMessage && (
                  <Col xs={12} className="mt-2">
                    <Label
                      style={{
                        color: isValid ? "green" : "red",
                        fontWeight: "bold",
                        fontSize: "15px",
                      }}
                    >
                      {statusMessage}
                    </Label>
                  </Col>
                )}
              </Row>
            
              {/* {organizations.length > 0 && (
                <FormGroup>
                  <Label for="organization" style={{ fontSize: "15px",fontWeight:'bold' }}>Organization</Label>
                  <Input
                    type="select"
                    name="organization"
                    style={{ fontSize: '14px' }} 
                    id="organization"
                    value={selectedOrganization?.OrgName || ""}
                    onChange={(e) => {
                      const org = organizations.find(o => o.OrgName === e.target.value);
                      setSelectedOrganization(org);
                    }}
                  >
                    <option value="" disabled>Select organization</option>
                    {organizations.map((org) => (
                      <option key={org.OrgName} value={org.OrgName}>
                        {org.OrgName}
                      </option>
                    ))}
                  </Input>
                </FormGroup>
              )} */}
              <Row className="mb-3 mt-2">
                <Col>
                


<Button
  color="info"
  className="mybutton"
  block
  onClick={async () => {
    const isPrepaid = sessionStorage.getItem('SiteType') === "True";

    if (isPrepaid) {
      // Prepaid flow: only check-in
      await handleSubmit();
    } else {
      // Non-prepaid: check-in then print
      const vehicleData = await handleSubmit();
      if (vehicleData && parseFloat(vehicleData.rate || 0) === 0) {
        // If rate is 0, print immediately
        setReceiptNumber(vehicleData.receiptNumber);
        setModal(true);
        resetForm();
      } else {
        // Otherwise, proceed to full payment flow
        await handlePaymentAndPrint();
      }
    }
  }}
  disabled={loading || parkingInDisabled}
>
  {sessionStorage.getItem('SiteType') === "True" ? "Parking In" : "Print"}
</Button>

{formError && (
  <div style={{ color: 'red', fontSize:'14px',marginTop: '10px' }}>
    {formError}
  </div>
)}




                </Col>
              </Row>
              <Row>
                <Col xs="6">
                  <Button color="info" className="mybutton" block onClick={handlePassClick}>
                    Pass
                  </Button>
                </Col>
                <Col xs="6">
                  <Button color="info" className="mybutton" block onClick={handlePenaltyClick}>
                    Penalty
                  </Button>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>

        {/* Third Column - Payment Section (conditionally shown) */}
      <Col>
  {showPaymentSection && (
    <Container>
      <Card className="payment-card" style={{ border: 'none' }}>
        <CardBody>
          {selectedVehicleType && (
            <div className="rate-display mb-3">
              <h6>
                Amount : <strong>{vehicleDetails?.rate || selectedVehicleType.rate}</strong>
              </h6>
            </div>
          )}

          {/* Show dropdown ONLY if rate > 0 */}
          {parseFloat(vehicleDetails?.rate || 0) !== 0 && (
            <FormGroup>
              <Label for="paymentMode" style={{ fontSize: "15px", fontWeight: 'bold' }}>
                Select Payment Mode
              </Label>
              <Input
                type="select"
                id="paymentMode"
                style={{ fontSize: '14px' }}
                value={selectedPaymentMode}
                onChange={handlePaymentModeChange}
              >
                <option value="" disabled>Select Payment Mode</option>
                {paymentModes.map((mode, index) => (
                  <option key={index} value={mode}>{mode}</option>
                ))}
              </Input>
            </FormGroup>
          )}

          {/* Status message */}
          {paymentStatus && (
            <div className={`mb-3 text-center fw-bold`} style={{
              fontSize: '13px',
              color: paymentStatus === 'failed' ? 'red' :
                     paymentStatus === 'success' ? 'green' : 'inherit'
            }}>
              {paymentStatus === 'processing' && <>Processing payment...</>}
              {paymentStatus === 'checking' && <>Verifying transaction...</>}
              {paymentStatus === 'success' && <>Payment successful!</>}
              {paymentStatus === 'failed' && <>{paymentError || 'Payment failed'}</>}
            </div>
          )}

          <Button
            color="primary"
            block
            className="mt-3"
            onClick={handlePaymentAndPrint}
          >
            {paymentStatus === 'success' ? 'Print Receipt' : 'Pay & Print'}
          </Button>
        </CardBody>
      </Card>
    </Container>
  )}
</Col>

      </Row>

      {/* Receipt Modals */}
      <Modal isOpen={modal} toggle={() => setModal(!modal)}>
        <ModalHeader toggle={() => setModal(!modal)}>Vehicle In Details</ModalHeader>
        <ModalBody>
          <div ref={receiptRef} className="receipt">
            {logoSrc ? (
              <img src={logoSrc} alt="Company Logo" height="70" width="90" className="center-image" />
            ) : (
              <div>Loading logo...</div>
            )}
            <div className="receipt-description">
              <p style={{ margin: '3px' }}><strong>{vehicleDetails.siteName}</strong></p>
              <p style={{ margin: '3px' }}>MANAGED BY</p>
              <p><strong>{companyName}</strong></p>
            </div>
            <h4 className="receipt-title"><strong>VEHICLE IN RECEIPT</strong></h4>
            <div className="receipt-item">
              <p>Ticket Number: <strong>{vehicleDetails.receiptNumber}</strong></p>
              <p>Vehicle Number: <strong>{vehicleDetails.vehNo}</strong></p>
              <p>Vehicle Type: <strong>{vehicleDetails.vehType}</strong></p>
              {vehicleDetails.Issuername && (
                <p>Issuer Name : <strong>{vehicleDetails.Issuername}</strong></p>
              )}
              {vehicleDetails.OrgName && (
                <p>Org Name : <strong>{vehicleDetails.OrgName}</strong></p>
              )}
              <p>In Time: <strong>{vehicleDetails.inTime}</strong></p>
              <p style={{fontSize:'14px',fontWeight:'bold'}}>Rate: <strong>{vehicleDetails.rate}</strong></p>
            </div>
            <p className="receipt-footer">
              <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
                We are not responsible for any vehicle damage or theft. Vehicles are parked at the
                owners risk. This receipt is valid for single-use only.
              </span>
            </p>
            <div className="qrcode-container" style={{ textAlign: 'center' }}>
              <QRCode value={vehicleDetails.receiptNumber || ''} size={100} />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={printReceipt}>Print</Button>
          <Button color="secondary" onClick={() => setModal(!modal)}>Cancel</Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={duplicateModal} toggle={() => setDuplicateModal(!duplicateModal)}>
      <ModalHeader toggle={() => setDuplicateModal(!duplicateModal)}>Vehicle In Details</ModalHeader>

<ModalBody>
  <div ref={duplicateReceiptRef} className="receipt">
    {/* <img src={mplus} height="80" width="150" className="center-image" alt="Logo" /> */}
    {logoSrc ? (
        <img
          src={logoSrc}
          alt="Company Logo"
         height="70" width="90" className="center-image" 
        />
      ) : (
        <div>Loading logo...</div>
      )}
    <div className="receipt-description">
      <p>
        <strong>{vehicleDetails.siteName}</strong>
      </p>
      <p>MANAGED BY</p>
      <p>
      <strong>{companyName}</strong>
      </p>
    </div>

    <h4 className="receipt-title">
      <strong>VEHICLE IN RECEIPT DUPLICATE</strong> {/* Underlined via CSS */}
    </h4>
    <div className="receipt-item">
      <p>
        Ticket Number: <strong>{vehicleDetails.receiptNumber}</strong>
      </p>
      <p>
        Vehicle Number: <strong>{vehicleDetails.vehNo}</strong>
      </p>
      <p>
        Vehicle Type: <strong>{vehicleDetails.vehType}</strong>
      </p>
      {vehicleDetails.Issuername && (
                <p>Issuer Name : <strong>{vehicleDetails.Issuername}</strong></p>
              )}
              {vehicleDetails.OrgName && (
                <p>Org Name : <strong>{vehicleDetails.OrgName}</strong></p>
              )}
      <p>
        In Time: <strong>{vehicleDetails.inTime}</strong>
      </p>
      <p>
        Rate: <strong>{vehicleDetails.rate}</strong>
      </p>
    </div>

    <p className="receipt-footer">
      <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
        We are not responsible for any vehicle damage or theft. Vehicles are parked at the
        owners risk. This receipt is valid for single-use only.
      </span>
    </p>
    {/* QR Code */}
    <div className="qrcode-container" style={{ textAlign: 'center' }}>
      <QRCode value={vehicleDetails.receiptNumber || ''} size={100} />
    </div>
  </div>

</ModalBody>

{/* <ModalFooter>
  <Button color="primary" onClick={printDuplicateReceipt}>
    Print Duplicate
  </Button>
  <Button color="secondary" onClick={() => setDuplicateModal(!duplicateModal)}>
    Cancel
  </Button>
</ModalFooter> */}
      </Modal>
    </Container>
  );
};

export default VehicleIn;