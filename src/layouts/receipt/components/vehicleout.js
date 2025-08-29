
import React, { useState, useRef, useEffect } from 'react';
import { Button, Input, Container, Row, Col, Card, CardBody, CardTitle, FormGroup, Label, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';
import axios from 'axios';
import successgif from '../../../assets/images/succsessful2.gif';
import '../../../assets/css/successgif.css';
import mplus from "../../../assets/images/mplus.png";

const VehicleLogout = () => {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [modal, setModal] = useState(false);
  const [duplicateModal, setDuplicateModal] = useState(false);
  const [logoutDetails, setLogoutDetails] = useState({});
  const receiptRef = useRef(null);
  const duplicateReceiptRef = useRef(null);
  const [showPaymentSection, setShowPaymentSection] = useState(false);
  const [showSuccessGif, setShowSuccessGif] = useState(false);
  const [loading, setLoading] = useState(false);
  const [logoSrc, setLogoSrc] = useState(null); // For dynamic logo
  const [companyName, setCompanyName] = useState("");
  const [parkingInDisabled, setParkingInDisabled] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const fetchLogoData = async () => {
      try {
        const response = await axios.post('/newapi/AppServerCall/CompanyLogoDetails');
        console.log('Company Logo API response:', response.data);

        if (response.data?.Data?.Companylist) {
          const company = response.data.Data.Companylist[0];
          const binaryData = new Uint8Array(company.BinaryDataForPrint);
          const blob = new Blob([binaryData], { type: 'image/png' });
          const url = URL.createObjectURL(blob);
          setLogoSrc(url); // Set the logo URL
          setCompanyName(company.CompanyName);
        }
      } catch (error) {
        console.error('Error fetching company logo:', error);
      }
    };

    fetchLogoData();
  }, []);




  const [paymentModes, setPaymentModes] = useState([]);
  const [selectedPaymentMode, setSelectedPaymentMode] = useState('');
  const [paymentTypes, setPaymentTypes] = useState({});
  const [paymentTypeIDs, setPaymentTypeIDs] = useState({}); // Store the idPayment dynamically


  useEffect(() => {
    const fetchPaymentTypes = async () => {
      try {
        const imei = sessionStorage.getItem('IMEI');
        const emailID = sessionStorage.getItem('Email');
        const password = sessionStorage.getItem('Password');
        const token = sessionStorage.getItem('Token');
        const siteId = sessionStorage.getItem('SiteId');

        const response = await axios.post('/newapi/AppServerCall/getPaymentTypes', null, {
          params: {
            imei,
            emailID,
            password,
            token,
            siteId
          }
        });

        if (response.data?.Data?.Plist && Array.isArray(response.data.Data.Plist)) {
          const modes = response.data.Data.Plist.map((item) => item.PaymentMode);
          const types = response.data.Data.Plist.reduce((acc, item) => {
            acc[item.PaymentMode] = item.PaymentType;
            return acc;
          }, {});

          const typeIDs = response.data.Data.Plist.reduce((acc, item) => {
            acc[item.PaymentMode] = item.idPayment; // Store idPayment dynamically
            return acc;
          }, {});

          setPaymentModes(modes);
          setPaymentTypes(types);
          setPaymentTypeIDs(typeIDs); // Set idPayment mapping
        } else {
          console.error('Unexpected response data format:', response.data);
          setPaymentModes([]);
          setPaymentTypes({});
          setPaymentTypeIDs({});
        }
      } catch (error) {
        console.error('Error fetching Payment Modes:', error);
        setPaymentModes([]);
        setPaymentTypes({});
        setPaymentTypeIDs({});
      }
    };

    fetchPaymentTypes();
  }, []);

  const handlePaymentModeChange = (e) => {
    const mode = e.target.value;
    setSelectedPaymentMode(mode);
    setSelectedPaymentType(paymentTypes[mode] || '');
  };

  const [selectedPaymentType, setSelectedPaymentType] = useState('');

  const handleANPRClick = async () => {
    console.log("ANPR button clicked");

    // Retrieve values from session storage
    const imei = sessionStorage.getItem("IMEI");
    const emailID = sessionStorage.getItem("Email");
    const password = sessionStorage.getItem("Password");
    const token = sessionStorage.getItem("Token");
    const siteId = sessionStorage.getItem("SiteId");
    const userid = sessionStorage.getItem("IdCustomer");
    const sitelanid = sessionStorage.getItem("sitelaneid");
    const anprid = sessionStorage.getItem("anprid");

    console.log(sitelanid)

    try {
      const response = await axios.post("/newapi/AppServerCall/getVehicleNumberFromANPRCamera", null, {
        params: {
          imei,
          emailID,
          password,
          token,
          siteId,
          userid,
          sitelanid,
          anprid,
        },
      });
      console.log("ANPR API response:", response.data); // Logs API response

      if (response.data && response.data.Data) {
        setVehicleNumber(response.data.Data); // Set the 'Data' field in the input box
      } else {
        console.error("No data received from ANPR API");
      }
    } catch (error) {
      console.error("Error fetching ANPR data:", error); // Log errors
    }
  };

  const [paymentStatus, setPaymentStatus] = useState(null); // null, 'processing', 'checking', 'success', 'failed'
  const [paymentError, setPaymentError] = useState('');
  const [receiptNumber, setReceiptNumber] = useState(null);
  const [lastSuccessMessage, setLastSuccessMessage] = useState(''); // New state to hold persistent message

const handleLogout = async () => {
  const imei = sessionStorage.getItem('IMEI');
  const emailID = sessionStorage.getItem('Email');
  const password = sessionStorage.getItem('Password');
  const token = sessionStorage.getItem('Token');
  const siteId = sessionStorage.getItem('SiteId');
  const deviceId = sessionStorage.getItem('DeviceId');
  const userId = sessionStorage.getItem('IdCustomer');
  const sitelaneId = sessionStorage.getItem("sitelaneid");
  const anprid = sessionStorage.getItem("anprid");

  try {
    const response = await axios.post('/newapi/AppServerCall/vehicleOutRequest', null, {
      params: {
        imei,
        emailID,
        password,
        token,
        vehNo: vehicleNumber,
        siteId,
        sitelaneId,
        anprid,
        deviceId,
        userId,
        isPrepaid: sessionStorage.getItem("SiteType") === "True" ? 1 : 0,
        paymenttype: 'Oline',
        paymentmode: 'QR'
      }
    });

    if (response.data?.ShResult === 100) {
      setLogoutDetails(response.data.Data);

      const responseRate = parseFloat(response.data.Data.rate || 0);
      const receiptNo = response.data.Data.receiptNumber;
      console.log("Rate from response:", responseRate);

      if (responseRate === 0) {
        console.log("Rate is 0, submitting default cash payment (type ID = 1)");

        // Submit payment response automatically with Cash (ID 1)
        const paymentResponse = await axios.post('/newapi/AppServerCall/submitResponse', null, {
          params: {
            token,
            ReceiptNo: receiptNo,
            CauseType: 'OUT',
            ReceiptType: 'receipt',
            paymenttypeID: 1, // 1 = Cash
          }
        });

        console.log("Payment response:", paymentResponse.data);

        if (paymentResponse.data?.ShResult === 100) {
          setShowSuccessGif(true);
          setTimeout(() => {
            setShowSuccessGif(false);
            setModal(true);
            resetForm();
          }, 2000);
        } else {
          throw new Error(paymentResponse.data?.Message || "Cash payment submission failed");
        }
      } else if (sessionStorage.getItem('SiteType') === "False") {
        setShowPaymentSection(true);
        setParkingInDisabled(true);
        console.log("Prepaid site detected, showing payment section.");
      } else {
        setShowSuccessGif(true);
        setTimeout(() => {
          setShowSuccessGif(false);
          setModal(true);
          resetForm();
        }, 2000);
      }

      return response.data.Data;
    } else {
      console.error("Vehicle check-in failed response:", response.data);
      throw new Error(response.data?.Message || "Vehicle check-in failed");
    }
  } catch (error) {
    console.error('Error logging out vehicle:', error);
  }
};


  const handlePaymentAndPrint = async () => {
    setLoading(true);
    setPaymentStatus('processing');
    setPaymentError('');
    setLastSuccessMessage('');

    try {
      const vehicleData = logoutDetails;
      if (!vehicleData) {
        setPaymentStatus('failed');
        setPaymentError('Vehicle data not available');
        return;
      }

      setReceiptNumber(vehicleData.receiptNumber);
      const responseRate = parseFloat(vehicleData.rate || 0);

      if (responseRate === 0) {
        setModal(true);
        resetForm();
        return;
      }

      if (!selectedPaymentMode) {
        setPaymentStatus('failed');
        setPaymentError('Please select payment mode');
        return;
      }

      const token = sessionStorage.getItem('Token');
      const paymentTypeID = paymentTypeIDs[selectedPaymentMode];

      const paymentResponse = await axios.post('/newapi/AppServerCall/submitResponse', null, {
        params: {
          token,
          ReceiptNo: vehicleData.receiptNumber,
          CauseType: 'OUT',
          ReceiptType: 'receipt',
          paymenttypeID: paymentTypeID,
        }
      });

      console.log('Payment response:', paymentResponse.data);

      if (selectedPaymentMode === 'Cash') {
        if (paymentResponse.data?.Message === 'Transaction Response Submitted Door Open Successfully.' || 'Transaction Response Submitted Successfully' ||
          paymentResponse.data?.Message === 'Transaction Response Submitted Door Access Not Yet.') {
          setPaymentStatus('success');
          setLastSuccessMessage('Payment successful!');
          setModal(true);
          resetForm();
        } else {
          throw new Error(paymentResponse.data?.Message || "Cash payment submission failed");
        }
      } else {
        // if (paymentResponse.data?.Message === 'Transaction Response Pending Submitted Successfully.') {
        if (paymentResponse.data?.Message === 'Transaction Response Pending.......') {

          setPaymentStatus('checking');
          await checkTransactionStatus(vehicleData.receiptNumber, paymentTypeID);
        } else {
          throw new Error(paymentResponse.data?.Message || "Payment submission failed");
        }
      }
    } catch (error) {
      setPaymentStatus('failed');
      setPaymentError(error.message);
      console.error("Error in payment flow:", error);
    } finally {
      setLoading(false);
    }
  };


  const checkTransactionStatus = async (receiptNum, paymentTypeID) => {
    const token = sessionStorage.getItem('Token');
    const delay = 1000;

    console.log('Starting transaction status check for non-cash payment:', {
      ReceiptNum: receiptNum,
      token: token,
      paymenttypeID: paymentTypeID
    });

    while (true) { // Infinite loop until success or error
      try {
        console.log(`Checking transaction status...`);

        const response = await axios.post(
          '/newapi/AppServerCall/CheckTransactionStatus',
          null,
          {
            params: {
              ReceiptNum: receiptNum,
              token: token,
              paymenttypeID: paymentTypeID
            }
          }
        );

        console.log('Transaction status response:', response.data);

        if (response.data?.TransMessage === "Successful") {
          setPaymentStatus('success');
          setLastSuccessMessage('✅ Payment successful!');
          console.log('Transaction successful! Opening print modal...');
          setTimeout(() => setModal(true), 500);
          resetForm();
          return;
        } else if (response.data?.TransMessage === "Pending") {
          console.log("Transaction still pending... retrying");
          // Continue polling
        } else if (response.data?.TransMessage) {
          console.warn('Transaction status error:', response.data.TransMessage);
          throw new Error(response.data.TransMessage); // Stop polling if error
        }

        await new Promise(resolve => setTimeout(resolve, delay));
      } catch (error) {
        console.error('Error checking transaction status:', error);
        // Optional: Retry even on error, or break based on specific conditions
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  };

  const resetForm = () => {
    setTimeout(() => {
      setVehicleNumber('');
      setSelectedPaymentMode('');
      setSelectedPaymentType('');
      setShowPaymentSection(false);
      setParkingInDisabled(false);
      setPaymentStatus(null);
    }, 1000);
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


  // const printDuplicateReceipt = () => {
  //   const printWindow = window.open("", "", "width=800,height=600");
  //   printWindow.document.open();
  //   printWindow.document.write(`
  //     <html>
  //       <head>
  //         <title>Print Duplicate Receipt</title>
  //         <style>
  //           .receipt {
  //             text-align: center;
  //           }
  //           .center-image {
  //             display: block;
  //             margin: 0 auto;
  //           }
  //           .receipt-description {
  //             display: flex;
  //             flex-direction: column;
  //             align-items: center;
  //             margin-bottom: 10px;
  //             margin: 10px 0 1px 0;
  //           }
  //           .receipt-description p {
  //             font-size: 12px;
  //             margin: 5px 0 1px 0;
  //             line-height: 1.1;
  //             color: #555;
  //           }
  //           .receipt-item p {
  //             font-size: 12px;
  //             margin: 1px 0;
  //             line-height: 1.1;
  //             white-space: nowrap;
  //           }
  //           .receipt-title {
  //             font-size: 14px;
  //             margin: 10px 0;
  //             text-align: center;
  //             border-bottom: 1px solid #000;
  //             padding-bottom: 5px;
  //           }
  //           .receipt-footer {
  //             font-size: 5px;
  //             line-height: 1.1;
  //             color: #555;
  //             font-family: Arial;
  //           }
  //         </style>
  //       </head>
  //       <body>
  //         ${duplicateReceiptRef.current.innerHTML}
  //       </body>
  //     </html>
  //   `);
  //   printWindow.document.close();

  //   // Listen for the afterprint event
  //   printWindow.addEventListener("afterprint", () => {
  //     printWindow.close();
  //     console.log("Duplicate print completed. Closing duplicate modal.");
  //     setDuplicateModal(false); // Close the duplicate modal
  //   });

  //   printWindow.focus();
  //   printWindow.print();
  // };

  const [vehicleData, setVehicleData] = useState([]);

  const [statusMessage, setStatusMessage] = useState("");
  const [isValid, setIsValid] = useState(null);
  const handleFastTagClick = async () => {
    const siteId = sessionStorage.getItem("SiteId");
    const siteLaneId = sessionStorage.getItem("sitelaneid");

    if (!siteId || !siteLaneId) {
      setStatusMessage("⚠️ Missing login/session parameters.");
      setIsValid(false);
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
        setStatusMessage("✅ FastTag  is Valid");
        setIsValid(true);
      } else if (ShResult === 101 || Message?.toLowerCase().includes("not found")) {
        setStatusMessage("❌ FastTag is Invalid");
        setIsValid(false);
      } else {
        setStatusMessage(`⚠️ FastTag Error: ${Message || "Unknown response"}`);
        setIsValid(false);
      }
    } catch (error) {
      console.error("FastTag API error:", error);
      setStatusMessage("⚠️ FastTag Error: Could not fetch data.");
      setIsValid(false);
    }
  };


  useEffect(() => {
    const fetchVehicleData = async () => {
      try {
        const imei = sessionStorage.getItem('IMEI');
        const emailID = sessionStorage.getItem('Email');
        const password = sessionStorage.getItem('Password');
        const token = sessionStorage.getItem('Token');
        const siteId = sessionStorage.getItem('SiteId');

        const response = await axios.post('/newapi/AppServerCall/GetVehicleCountTotalDataBySiteID', {
          imei,
          emailID,
          password,
          token,
          siteId,
        });

        console.log('Vehicle Count API response:', response.data);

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
        <Col >


          <Container>
            <br></br>

            {vehicleData.length > 0 ? (

              <table className="table" style={{ width: '80%' }}>
                <thead>
                  <tr>
                    <th style={{ fontSize: '14px' }}>Field</th>
                    <th style={{ fontSize: '14px' }}>Two-Wheeler</th>
                    <th style={{ fontSize: '14px' }}>Four-Wheeler</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicleData.map((vehicle, index) => (
                    <React.Fragment key={index}>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>Capacity</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.Capacity ?? 0}</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.Capacity ?? 0}</td>
                      </tr>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>In </td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.enterBikeCount ?? 0}</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.enterCarCount ?? 0}</td>
                      </tr>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>Out </td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.leaveBikeCount ?? 0}</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.leaveCarCount ?? 0}</td>
                      </tr>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>Stack</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.StackBikeCount ?? 0}</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.StackCarCount ?? 0}</td>
                      </tr>
                      <tr>
                        <td style={{ fontSize: '12px', textAlign: 'center', fontWeight: 'bold' }}>Available</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.AvailableBikeCount ?? 0}</td>
                        <td style={{ fontSize: '12px', textAlign: 'center' }}>{vehicle.AvailableCarCount ?? 0}</td>
                      </tr>

                    </React.Fragment>
                  ))}
                </tbody>
              </table>

            ) : (
              <h6 style={{ fontWeight: 'bold' }}>No vehicle count camera available.</h6>
            )}
            <br></br>
          </Container>


        </Col>
        <Col md="5">
          <Card className='formcard'>
            <CardBody>
              <CardTitle tag="h6" className="cardt text-center">Vehicle out</CardTitle>
              <Row>
                {/* Vehicle Number Input */}
                <Label for="vehicleNumber" style={{ fontSize: '16px' }}>
                  Vehicle Number
                </Label>

                <Col md={12} >
                  <FormGroup>
                    <Input
                      type="text"
                      id="vehicleNumber"
                      value={vehicleNumber}
                      onChange={(e) => setVehicleNumber(e.target.value)}
                      placeholder="Enter vehicle number"
                      style={{ fontSize: "16px" }}
                    />
                  </FormGroup>
                </Col>
                </Row>
                <Row>
                {/* ANPR Button */}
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

                {/* FastTag Button */}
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
<br></br>
              {/* {sessionStorage.getItem('SiteType') === "False" && (
           
<FormGroup>
                 <Label for="paymentType" style={{ fontSize: "14px" }}>
                   Select Payment Mode
                 </Label>
                 <Input
                   type="select"
                   id="paymentMode"
                       style={{ fontSize: '14px' }} 
                   value={selectedPaymentMode}
                   onChange={handlePaymentModeChange}
                 >
                   <option value="" disabled>
                     Select Payment Mode
                   </option>
                   {paymentModes.map((mode, index) => (
                     <option key={index} value={mode}>
                       {mode}
                     </option>
                   ))}
                 </Input>
               </FormGroup>
             )}
              {errorMessage && <p className="text-danger">{errorMessage} </p>} */}

              <Row>
                {/* <Col xs="6">
                  <Button className='mybutton' color="info" block onClick={handleLogout}>Vehicle out</Button>
                </Col>
                <Col xs="6">
                  <Button className='mybutton' color="info" block>Scan QR</Button>
                </Col> */}



                {sessionStorage.getItem('SiteType') === "True" && (
                  <Button
                    color="info"
                    className="mybutton"
                    block
                    onClick={sessionStorage.getItem('SiteType') === "True" ? handleLogout : handlePaymentAndPrint}
                    disabled={loading || parkingInDisabled}
                  >
                    {sessionStorage.getItem('SiteType') === "True" ? "Parking Out" : "Parking Out"}
                  </Button>
                )}

                {sessionStorage.getItem('SiteType') === "False" && (
                  <Button
                    color="info"
                    className="mybutton"
                    block
                    onClick={sessionStorage.getItem('SiteType') === "False" ? handleLogout : handlePaymentAndPrint}
                    disabled={loading || parkingInDisabled}
                  >
                    {sessionStorage.getItem('SiteType') === "False" ? "Parking Out" : "Parking Out"}
                  </Button>
                )}



                {formError && (
                  <div style={{ color: 'red', fontSize: '14px', marginTop: '10px' }}>
                    {formError}
                  </div>
                )}


              </Row>
              {showSuccess && (
                <div className="success-overlay">
                  <img src={successgif} alt="Success" className="success-gif" />
                </div>
              )}
            </CardBody>
          </Card>
        </Col>
        <Col>
          {showPaymentSection && parseFloat(logoutDetails?.rate || 0) !== 0 && (
            <Container>
              <Card className="payment-card" style={{ border: 'none' }}>
                <CardBody>

                  <div className="rate-display mb-3">
                    <h6>Amount : <strong>{logoutDetails?.rate}</strong></h6>
                  </div>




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
                  {/* Status message display */}
                  {paymentStatus && (
                    <div
                      className={`mb-3 text-center fw-bold`}
                      style={{
                        fontSize: '13px',
                        color:
                          paymentStatus === 'failed'
                            ? 'red'
                            : paymentStatus === 'success'
                              ? 'green'
                              : 'inherit',
                      }}
                    >
                      {paymentStatus === 'processing' && (
                        <>
                          <div
                            className="spinner-border spinner-border-sm text-primary me-2"
                            role="status"
                          />
                          Processing payment...
                        </>
                      )}
                      {paymentStatus === 'checking' && (
                        <>
                          <div
                            className="spinner-border spinner-border-sm text-primary me-2"
                            role="status"
                          />
                          Verifying transaction...
                        </>
                      )}
                      {paymentStatus === 'success' && (
                        <>
                          <i className="bi bi-check-circle-fill me-2" />
                          Payment successful!
                        </>
                      )}
                      {paymentStatus === 'failed' && (
                        <>
                          <i className="bi bi-x-circle-fill me-2" />
                          {paymentError || 'Payment failed'}
                        </>
                      )}
                    </div>
                  )}

                  {/* <Button
                    color="primary"
                    block
                    className="mt-3"
                    onClick={handlePaymentAndPrint}
                    disabled={!selectedPaymentMode || loading || ['processing', 'checking'].includes(paymentStatus)}
                  >
                    {paymentStatus === 'success' ? 'Print Receipt' : 'Print'}
                  </Button> */}
                  <Button
                    color="primary"
                    block
                    className="mt-3"
                    onClick={handlePaymentAndPrint}
                  >
                    {paymentStatus === 'success' ? 'Print Receipt' : 'Print'}
                  </Button>
                </CardBody>
              </Card>
            </Container>
          )}
        </Col>
      </Row>
      <Modal isOpen={modal} toggle={() => setModal(!modal)}>
        <ModalHeader toggle={() => setModal(!modal)}>Vehicle out Details</ModalHeader>
        <ModalBody>
          <div id="printable-receipt" ref={receiptRef} className="receipt">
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
                <strong>{logoutDetails.siteName}</strong>
              </p>
              <p>MANAGED BY</p>
              <p>
                <strong>{companyName}</strong>
              </p>
            </div>

            <h4 className="receipt-title">
              <strong>VEHICLE OUT RECEIPT</strong> {/* Underlined via CSS */}
            </h4>
            <div className="receipt-item">
              <p>Receipt Number:<strong> {logoutDetails.receiptNumber}</strong></p>
              <p>Vehicle Number:<strong> {logoutDetails.vehNo}</strong></p>
              <p>
                Vehicle Type: <strong>{logoutDetails.vehType}</strong>
              </p>
              {logoutDetails.Issuername && (
                <p>
                  Issuer Name : <strong>{logoutDetails.Issuername}</strong>
                </p>
              )}
              {logoutDetails.OrgName && (
                <p>
                  Org Name : <strong>{logoutDetails.OrgName}</strong>
                </p>
              )}

              <p>In Time:<strong> {logoutDetails.inTime}</strong></p>
              <p>Out Time:<strong> {logoutDetails.outTime}</strong></p>

              <p>Total Amount:<strong> {logoutDetails.rate}</strong></p>
            </div>
            <p className="receipt-footer">
              <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
                We are not responsible for any vehicle damage or theft. Vehicles are parked at the
                owners risk. This receipt is valid for single-use only.
              </span>
            </p>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={printReceipt}>
            Print
          </Button>
          <Button color="secondary" onClick={() => setModal(!modal)}>Cancel</Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={duplicateModal} toggle={() => setDuplicateModal(!duplicateModal)}>
        <ModalHeader toggle={() => setDuplicateModal(!duplicateModal)}>Vehicle out Details Duplicate</ModalHeader>
        <ModalBody>
          <div id="printable-receipt-duplicate" ref={duplicateReceiptRef} className="receipt">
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
                <strong>{logoutDetails.siteName}</strong>
              </p>
              <p>MANAGED BY</p>
              <p>
                <strong>{companyName}</strong>
              </p>
            </div>

            <h4 className="receipt-title">
              <strong>VEHICLE OUT RECEIPT DUPLICATE</strong> {/* Underlined via CSS */}
            </h4>
            <div className="receipt-item">
              <p>Receipt Number:<strong> {logoutDetails.receiptNumber}</strong></p>
              <p>Vehicle Number:<strong> {logoutDetails.vehNo}</strong></p>
              <p>
                Vehicle Type: <strong>{logoutDetails.vehType}</strong>
              </p>
              {logoutDetails.Issuername && (
                <p>
                  Issuer Name : <strong>{logoutDetails.Issuername}</strong>
                </p>
              )}
              {logoutDetails.OrgName && (
                <p>
                  Org Name : <strong>{logoutDetails.OrgName}</strong>
                </p>
              )}

              <p>In Time:<strong> {logoutDetails.inTime}</strong></p>
              <p>Out Time:<strong> {logoutDetails.outTime}</strong></p>

              <p>Total Amount:<strong> {logoutDetails.rate}</strong></p>
            </div>
            <p className="receipt-footer">
              <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
                We are not responsible for any vehicle damage or theft. Vehicles are parked at the
                owners risk. This receipt is valid for single-use only.
              </span>
            </p>
          </div>
        </ModalBody>
        {/* <ModalFooter>
          <Button color="primary" onClick={printDuplicateReceipt}>
            Print Duplicate
          </Button>
          <Button color="secondary" onClick={() => setDuplicateModal(!duplicateModal)}>Cancel</Button>
        </ModalFooter> */}
      </Modal>
    </Container>
  );
};

export default VehicleLogout;
