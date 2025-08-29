

import React, { useState, useEffect, useRef } from 'react';
import {
  Button, Input, Container, Row, Col, FormGroup, Label, Card, CardBody, CardTitle, Modal, ModalHeader, ModalBody, ModalFooter
} from 'reactstrap';
import axios from 'axios';
import successgif from '../../../assets/images/succsessful2.gif';
import '../../../assets/css/successgif.css';
import mplus from "../../../assets/images/mplus.png";
import QRCode from 'react-qr-code'; // Import QRCode
const Panelty = () => {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [penaltyFor, setPenaltyFor] = useState('');
  const [penaltyRate, setPenaltyRate] = useState(0);
  const [noOfTimes, setNoOfTimes] = useState(1);
  const [amount, setAmount] = useState(0);
  const [penaltyTypes, setPenaltyTypes] = useState([]);
  const [success, setSuccess] = useState(false);
  const [modal, setModal] = useState(false);
  const [duplicateModal, setDuplicateModal] = useState(false);
  const [vehicleDetails, setVehicleDetails] = useState({});

  const receiptRef = useRef(null);
  const duplicateReceiptRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const [logoSrc, setLogoSrc] = useState(null); // For dynamic logo
  const [companyName, setCompanyName] = useState("");


  const [paymentModes, setPaymentModes] = useState([]);
  const [paymentTypes, setPaymentTypes] = useState({});
  const [paymentTypeIDs, setPaymentTypeIDs] = useState({});
  const [selectedPaymentMode, setSelectedPaymentMode] = useState('');
  const [selectedPaymentType, setSelectedPaymentType] = useState('');
  const [isPaymentDropdownVisible, setIsPaymentDropdownVisible] = useState(false);

    const [paymentStatus, setPaymentStatus] = useState(null); // null, 'processing', 'checking', 'success', 'failed'
    const [paymentError, setPaymentError] = useState('');
    const [receiptNumber, setReceiptNumber] = useState(null);
    const [lastSuccessMessage, setLastSuccessMessage] = useState(''); // New state to hold persistent message
    
    const [checkedInVehicleData, setCheckedInVehicleData] = useState(null); // New state
  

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
    printWindow.print();

    // Wait for the print window to close before proceeding
    const checkPrintCompletion = setInterval(() => {
      if (printWindow.closed) {
        clearInterval(checkPrintCompletion);
        console.log("First print completed. Closing first modal and opening duplicate modal.");
        setModal(false); // Close the first modal
        setTimeout(() => {
          setDuplicateModal(true); // Open the duplicate modal after a delay
        }, 1000);
      }
    }, 500);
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
  //   printWindow.focus();
  //   printWindow.print();

  //   // Wait for the print window to close before proceeding
  //   const checkPrintCompletion = setInterval(() => {
  //     if (printWindow.closed) {
  //       clearInterval(checkPrintCompletion);
  //       console.log("Duplicate print completed. Closing duplicate modal.");
  //       setDuplicateModal(false); // Close the duplicate modal
  //     }
  //   }, 500);
  // };


  const handlePaymentModeChange = (e) => {
    const mode = e.target.value;
    setSelectedPaymentMode(mode);
    setSelectedPaymentType(paymentTypes[mode] || '');
  };
  // Fetch Payment Types
  useEffect(() => {
    const fetchPaymentTypes = async () => {
      try {
        const imei = sessionStorage.getItem('IMEI');
        const emailID = sessionStorage.getItem('Email');
        const password = sessionStorage.getItem('Password');
        const token = sessionStorage.getItem('Token');
        const siteId = sessionStorage.getItem('SiteId');

        const response = await axios.post('/newapi/AppServerCall/getPaymentTypes', null, {
          params: { imei, emailID, password, token, siteId },
        });

        if (response.data?.Data?.Plist && Array.isArray(response.data.Data.Plist)) {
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


  useEffect(() => {
    const fetchPenaltyTypes = async () => {
      try {
        const imei = sessionStorage.getItem('IMEI');
        const emailID = sessionStorage.getItem('Email');
        const password = sessionStorage.getItem('Password');
        const token = sessionStorage.getItem('Token');
        const siteId = sessionStorage.getItem('SiteId');

        const response = await axios.post('/newapi/AppServerCall/getPenaltyTypes', {
          imei,
          emailID,
          password,
          token,
          siteId
        });

        if (response.data?.Data?.penaltylist && Array.isArray(response.data.Data.penaltylist)) {
          setPenaltyTypes(response.data.Data.penaltylist);
          const initialPenalty = response.data.Data.penaltylist[0];
          setPenaltyFor(initialPenalty?.penaltyType || '');
          setPenaltyRate(initialPenalty?.charges || 0);
          setAmount(noOfTimes * (initialPenalty.charges || 0));
        } else {
          console.error('Unexpected response data format:', response.data);
          setPenaltyTypes([]);
        }
      } catch (error) {
        console.error('Error fetching penalty types:', error);
        setPenaltyTypes([]);
      }
    };

    fetchPenaltyTypes();
  }, []);

  const handleNoOfTimesChange = (e) => {
    const times = parseInt(e.target.value, 10);
    setNoOfTimes(times);
    setAmount(times * penaltyRate);
  };

  const handlePenaltyTypeChange = (e) => {
    const selectedPenalty = e.target.value;
    const penaltyInfo = penaltyTypes.find(penalty => penalty.penaltyType === selectedPenalty);
    if (penaltyInfo) {
      setPenaltyFor(penaltyInfo.penaltyType);
      setPenaltyRate(penaltyInfo.charges || 0);
      setAmount(noOfTimes * (penaltyInfo.charges || 0));
    }
  };


  const handlePenaltyRateChange = (e) => {
    const newRate = parseFloat(e.target.value) || 0;
    setPenaltyRate(newRate);
    setAmount(noOfTimes * newRate);
  };

 const [submittedPenalty, setSubmittedPenalty] = useState(null); // To store the submitted penalty data
  const [showPaymentSection, setShowPaymentSection] = useState(false); // To toggle payment section
  const [penaltySubmitted, setPenaltySubmitted] = useState(false);

// Modify the handleSubmit function
const handleSubmit = async () => {
  try {
    const storedSession = {
      imei: sessionStorage.getItem('IMEI'),
      emailID: sessionStorage.getItem('Email'),
      password: sessionStorage.getItem('Password'),
      token: sessionStorage.getItem('Token'),
      siteId: sessionStorage.getItem('SiteId'),
      deviceId: sessionStorage.getItem('DeviceId'),
      userId: sessionStorage.getItem('IdCustomer'),
      vehNo: vehicleNumber,
      penaltyType: penaltyFor,
      penaltyRate: penaltyRate,
      no_of_time: noOfTimes
    };

    console.log("📤 Sending penaltyDetails with:", storedSession);

    const penaltyResponse = await axios.post('/newapi/AppServerCall/penaltyDetails', null, {
      params: storedSession
    });

    console.log('✅ Penalty API Response:', penaltyResponse);

    if (!penaltyResponse.data?.Data) {
      console.error("❌ Penalty details saving failed:", penaltyResponse.data);
      throw new Error('Failed to save penalty details');
    }

    const vehicleData = penaltyResponse.data.Data;
    console.log('🚗 Vehicle Data received:', vehicleData);

    setVehicleDetails(vehicleData);
    setSubmittedPenalty(vehicleData);
    setPenaltySubmitted(true); // Set penalty submitted to true
    
    if (amount === 0) {
      console.log('🧾 Amount is 0, opening receipt modal directly');
      setModal(true);
      setTimeout(() => {
        resetForm();
      }, 2000);
      return;
    }

  } catch (error) {
    console.error('❗ Error in handleSubmit:', error);
    setPaymentStatus('failed');
    setPaymentError(error.message || 'Submission failed');
  }
};

const handlePayment = async () => {
  setLoading(true);
  setPaymentStatus('processing');
  setPaymentError('');
  setLastSuccessMessage('');

  try {
    if (!submittedPenalty) {
      throw new Error('Penalty data not available');
    }

    if (!selectedPaymentMode) {
      throw new Error('Please select payment mode');
    }

    const token = sessionStorage.getItem('Token');
    const paymentTypeID = paymentTypeIDs[selectedPaymentMode];

    const params = {
      token,
      ReceiptNo: submittedPenalty.PenaltyNumber,
      CauseType: 'PENALTY',
      ReceiptType: 'penalty',
      paymenttypeID: paymentTypeID,
    };

    // 🔍 Log the request data being sent
    console.log('📤 Submitting payment with params:', params);

    const paymentResponse = await axios.post('/newapi/AppServerCall/submitResponse', null, {
      params
    });

    // ✅ Log the full API response
    console.log('✅ Payment API response:', paymentResponse.data);

    if (selectedPaymentMode === 'Cash') {
      if (["Transaction Response Submitted Door Open Successfully.", 
           "Transaction Response Submitted Door Access Not Yet.",
           "Transaction Response Submitted Successfully."].includes(paymentResponse.data?.Message)) {
        setPaymentStatus('success');
        setLastSuccessMessage('✅ Payment successful!');
        setModal(true);
        setTimeout(() => {
          resetForm();
        }, 2000);
      } else {
        throw new Error(paymentResponse.data?.Message || "Cash payment submission failed");
      }
    } else {
      if (paymentResponse.data?.Message === 'Transaction Response Pending.......') {
        setPaymentStatus('checking');
        await checkTransactionStatus(submittedPenalty.PenaltyNumber, paymentTypeID);
      } else {
        throw new Error(paymentResponse.data?.Message || "Payment submission failed");
      }
    }
  } catch (error) {
    console.error('❗ Error in handlePayment:', error);
    setPaymentStatus('failed');
    setPaymentError(error.message);
  } finally {
    setLoading(false);
  }
};

const checkTransactionStatus = async (receiptNum, paymentTypeID) => {
  const token = sessionStorage.getItem('Token');
  const delay = 1000;

  while (true) {
    try {
      const params = {
        ReceiptNum: receiptNum,
        token,
        paymenttypeID: paymentTypeID
      };

      // 🔍 Log the request
      console.log('🔄 Checking transaction status with params:', params);

      const response = await axios.post('/newapi/AppServerCall/CheckTransactionStatus', null, {
        params
      });

      // ✅ Log the full response
      console.log('📥 Transaction Status API response:', response.data);

      if (response.data?.TransMessage === "Successful") {
        setPaymentStatus('success');
        setLastSuccessMessage('Payment successful!');
        setModal(true);
        setTimeout(() => {
          resetForm();
        }, 2000);
        return;
      } else if (response.data?.TransMessage === "Pending") {
        console.log('⏳ Payment still pending...');
        await new Promise(resolve => setTimeout(resolve, delay));
      } else if (response.data?.TransMessage) {
        console.warn('⚠️ Payment error:', response.data.TransMessage);
        throw new Error(response.data.TransMessage);
      }
    } catch (error) {
      console.error('❗ Error while checking transaction status:', error);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
};


const resetForm = () => {
  setVehicleNumber('');
  setNoOfTimes(1);
  setSelectedPaymentMode('');
  setPaymentStatus('');
  setSuccess(false);
  setPaymentError('');
  setSubmittedPenalty(null);
  setPenaltySubmitted(false);
  
};



 


  return (
    <Container>
      <Row className="justify-content-center">
        <Col md="10">
          {success && (
            <div className="success-overlay">
              <img src={successgif} alt="Success" className="success-gif" />
            </div>
          )}
          <Card className='formcard'>
            <CardBody>

              <CardTitle tag="h6" className="cardt text-center">Penalty</CardTitle>
              <Row>
                <Col md='6'>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="vehicleNumber">Vehicle Number</Label>
                    <Input
                      type="text"
                      id="vehicleNumber"
                      value={vehicleNumber}
                      style={{ fontSize: '14px' }}
                      placeholder="Enter Vehicle No"
                      onChange={(e) => setVehicleNumber(e.target.value)}
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="noOfTimes">Number of Times</Label>
                    <Input
                      type="number"
                      id="noOfTimes"
                      style={{ fontSize: '14px' }}
                      value={noOfTimes}
                      onChange={handleNoOfTimesChange}
                    />
                  </FormGroup>


                </Col>
                <Col md='6'>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="penaltyType">Penalty Type</Label>
                    <Input
                      type="select"
                      id="penaltyType"
                      value={penaltyFor}
                      style={{ fontSize: '14px' }}
                      onChange={handlePenaltyTypeChange}
                    >
                      {penaltyTypes.map((penalty, index) => (
                        <option key={index} value={penalty.penaltyType}>
                          {penalty.penaltyType}
                        </option>
                      ))}
                    </Input>
                  </FormGroup>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="penaltyRate">Penalty Rate</Label>
                    <Input
                      type="number"
                      id="penaltyRate"
                      value={penaltyRate}
                      style={{ fontSize: '14px' }}
                      onChange={handlePenaltyRateChange}

                    />
                  </FormGroup>

                </Col>
                <FormGroup>
                  <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="amount">Total Amount</Label>
                  <Input
                    type="text"
                    id="amount"
                    value={amount.toFixed(2)}
                    style={{ fontSize: '14px' }}
                    readOnly
                  />
                </FormGroup>
                
               {/* Submit button and status */}
        <div className="d-flex justify-content-start">
          <Button
            color="primary"
            size="sm"
            onClick={handleSubmit}
            disabled={penaltySubmitted}
          >
            Submit Penalty
          </Button>
          
          {penaltySubmitted && (
            <span className=" mb-3 text-center fw-bold ms-2 text-success" style={{ alignSelf: 'center',fontSize:'14px' }}>
            
              Penalty submitted successfully
            </span>
          )}
        </div>

        {/* Payment section */}
        {penaltySubmitted && amount > 0 && (
          <>
            <FormGroup className="mt-3">
              <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="paymentMode">
                Payment Mode
              </Label>
              <Input 
                type="select" 
                id="paymentMode" 
                style={{ fontSize: '14px' }} 
                value={selectedPaymentMode} 
                onChange={handlePaymentModeChange}
              >
                <option value="">Select Payment Mode</option>
                {paymentModes.map((mode, index) => (
                  <option key={index} value={mode}>{mode}</option>
                ))}
              </Input>
            </FormGroup>

            {/* Payment status */}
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

            {/* Pay button */}
            <div className="d-flex justify-content-start">
              <Button 
                color="primary" 
                size="sm" 
                onClick={handlePayment} 
                disabled={!selectedPaymentMode || paymentStatus === 'processing'}
              >
                {paymentStatus === 'processing' ? (
                  <>
                    <div className="spinner-border spinner-border-sm me-2" role="status" />
                    Processing...
                  </>
                ) : (
                  'Make Payment'
                )}
              </Button>
            </div>
          </>
        )}


              </Row>





            </CardBody>
          </Card>
        </Col>
      </Row>
      <Modal isOpen={modal} toggle={() => setModal(!modal)}>
        <ModalHeader toggle={() => setModal(!modal)}>Penalty Details</ModalHeader>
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
              <p style={{ margin: '3px' }}>
                <strong>{sessionStorage.getItem('SiteName')}</strong>
              </p>
              <p style={{ margin: '3px' }}>MANAGED BY</p>
              <p>
                <strong>{companyName}</strong>
              </p>
            </div>

            <h4 className="receipt-title">
              <strong>PENALTY RECEIPT</strong> {/* Underlined via CSS */}
            </h4>
            <div className="receipt-item">
              <p>Vehicle Number:<strong> {vehicleDetails?.vehno || ''} </strong></p>
              <p>PenaltyNumber:<strong> {vehicleDetails?.PenaltyNumber || ''} </strong></p>
              <p>Penalty Type:<strong> {vehicleDetails?.penaltyType || ''} </strong></p>
              <p>Penalty Rate:<strong> {vehicleDetails?.penaltyrate || ''} </strong></p>
              <p>No of Times:<strong> {vehicleDetails?.no_of_time || ''} </strong></p>
              <p>Total Amount:<strong> {vehicleDetails?.amount || ''} </strong></p>
            </div>
            <p className="receipt-footer">
              <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
                We are not responsible for any vehicle damage or theft. Vehicles are parked at the
                owners risk. This receipt is valid for single-use only.
              </span>
            </p>
            {/* QR Code */}
            <div className="qrcode-container" style={{ textAlign: 'center' }}>
              <QRCode value={vehicleDetails.PenaltyNumber || ''} size={100} />
            </div>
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
        <ModalHeader toggle={() => setDuplicateModal(!duplicateModal)}>Penalty Details Duplicate</ModalHeader>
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
              <p style={{ margin: '3px' }}>
                <strong>{sessionStorage.getItem('SiteName')}</strong>
              </p>
              <p style={{ margin: '3px' }}>MANAGED BY</p>
              <p>
                <strong>{companyName}</strong>
              </p>
            </div>

            <h4 className="receipt-title">
              <strong>PENALTY RECEIPT DUPLICATE</strong> {/* Underlined via CSS */}
            </h4>
            <div className="receipt-item">
              <p>Vehicle Number:<strong> {vehicleDetails?.vehno || ''} </strong></p>
              <p>PenaltyNumber:<strong> {vehicleDetails?.PenaltyNumber || ''} </strong></p>
              <p>Penalty Type:<strong> {vehicleDetails?.penaltyType || ''} </strong></p>
              <p>Penalty Rate:<strong> {vehicleDetails?.penaltyrate || ''} </strong></p>
              <p>No of Times:<strong> {vehicleDetails?.no_of_time || ''} </strong></p>
              <p>Total Amount:<strong> {vehicleDetails?.amount || ''} </strong></p>

            </div>
            <p className="receipt-footer">
              <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
                We are not responsible for any vehicle damage or theft. Vehicles are parked at the
                owners risk. This receipt is valid for single-use only.
              </span>
            </p>
            {/* QR Code */}
            <div className="qrcode-container" style={{ textAlign: 'center' }}>
              <QRCode value={vehicleDetails.PenaltyNumber || ''} size={100} />
            </div>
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

export default Panelty;
