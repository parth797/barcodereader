


// import React, { useState, useEffect, useRef } from 'react';
// import {
//   Button, Input, Container, Row, Col, FormGroup, Label, Card, CardBody, CardTitle, Modal, ModalHeader, ModalBody, ModalFooter
// } from 'reactstrap';
// import axios from 'axios';
// import successgif from '../../../assets/images/succsessful2.gif';
// import '../../../assets/css/successgif.css';
// import QRCode from 'react-qr-code'; // Import QRCode
// import mplus from "../../../assets/images/mplus.png";

// const Pass = () => {
//   const [vehicleType, setVehicleType] = useState('');
//   const [vehicleNumber, setVehicleNumber] = useState('');
//   const [selectDate, setSelectDate] = useState('');
//   const [endDate, setEndDate] = useState('');
//   const [passType, setPassType] = useState('');
//   const [passTypes, setPassTypes] = useState([]);
//   const [passAmount, setPassAmount] = useState('');
//   const [dailyRate, setDailyRate] = useState(0);
//   const [editableAmount, setEditableAmount] = useState(0);
//   const [vehicleUserName, setVehicleUserName] = useState('');
//   const [companyName, setCompanyName] = useState('');
//   const [contactno, setContactno] = useState('');
//   const [email, setEmail] = useState(null);
//   const [designation, setDesignation] = useState(null);
//   const [success, setSuccess] = useState(false);
//   const [vehicleDetails, setVehicleDetails] = useState({});
//   const [modal, setModal] = useState(false);
//   const [duplicateModal, setDuplicateModal] = useState(false);
//   const receiptRef = useRef(null);
//   const duplicateReceiptRef = useRef(null);
//   const [loading, setLoading] = useState(false);


//   const [logoSrc, setLogoSrc] = useState(null); // For dynamic logo
//   const [companyNa, setCompanyNa] = useState("");

//   useEffect(() => {
//     const fetchLogoData = async () => {
//       try {
//         const response = await axios.post('/newapi/AppServerCall/CompanyLogoDetails');
//         console.log('Company Logo API response:', response.data);

//         if (response.data?.Data?.Companylist) {
//           const company = response.data.Data.Companylist[0];
//           const binaryData = new Uint8Array(company.BinaryDataForPrint);
//           const blob = new Blob([binaryData], { type: 'image/png' });
//           const url = URL.createObjectURL(blob);
//           setLogoSrc(url); // Set the logo URL
//           setCompanyNa(company.CompanyNa);
//         }
//       } catch (error) {
//         console.error('Error fetching company logo:', error);
//       }
//     };

//     fetchLogoData();
//   }, []);





//     const printReceipt = () => {
//     const printWindow = window.open("", "", "width=800,height=600");
//     printWindow.document.open();
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Print Receipt</title>
//           <style>
//             .receipt {
//               text-align: center;
//             }
//             .center-image {
//               display: block;
//               margin: 0 auto;
//             }
//             .receipt-description {
//               display: flex;
//               flex-direction: column;
//               align-items: center;
//               margin-bottom: 10px;
//               margin: 10px 0 1px 0;
//             }
//             .receipt-description p {
//               font-size: 12px;
//               margin: 5px 0 1px 0;
//               line-height: 1.1;
//               color: #555;
//             }
//             .receipt-item p {
//               font-size: 12px;
//               margin: 1px 0;
//               line-height: 1.1;
//               white-space: nowrap;
//             }
//             .receipt-title {
//               font-size: 14px;
//               margin: 10px 0;
//               text-align: center;
//               border-bottom: 1px solid #000;
//               padding-bottom: 5px;
//             }
//             .receipt-footer {
//               font-size: 5px;
//               line-height: 1.1;
//               color: #555;
//               font-family: Arial;
//             }
//           </style>
//         </head>
//         <body>
//           ${receiptRef.current.innerHTML}
//         </body>
//       </html>
//     `);
//     printWindow.document.close();
//     printWindow.focus();
//     printWindow.print();

//     // Wait for the print window to close before proceeding
//     const checkPrintCompletion = setInterval(() => {
//       if (printWindow.closed) {
//         clearInterval(checkPrintCompletion);
//         console.log("First print completed. Closing first modal and opening duplicate modal.");
//         setModal(false); // Close the first modal
//         setTimeout(() => {
//           setDuplicateModal(true); // Open the duplicate modal after a delay
//         }, 1000);
//       }
//     }, 500);
//   };

//   const printDuplicateReceipt = () => {
//     const printWindow = window.open("", "", "width=800,height=600");
//     printWindow.document.open();
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Print Duplicate Receipt</title>
//           <style>
//             .receipt {
//               text-align: center;
//             }
//             .center-image {
//               display: block;
//               margin: 0 auto;
//             }
//             .receipt-description {
//               display: flex;
//               flex-direction: column;
//               align-items: center;
//               margin-bottom: 10px;
//               margin: 10px 0 1px 0;
//             }
//             .receipt-description p {
//               font-size: 12px;
//               margin: 5px 0 1px 0;
//               line-height: 1.1;
//               color: #555;
//             }
//             .receipt-item p {
//               font-size: 12px;
//               margin: 1px 0;
//               line-height: 1.1;
//               white-space: nowrap;
//             }
//             .receipt-title {
//               font-size: 14px;
//               margin: 10px 0;
//               text-align: center;
//               border-bottom: 1px solid #000;
//               padding-bottom: 5px;
//             }
//             .receipt-footer {
//               font-size: 5px;
//               line-height: 1.1;
//               color: #555;
//               font-family: Arial;
//             }
//           </style>
//         </head>
//         <body>
//           ${duplicateReceiptRef.current.innerHTML}
//         </body>
//       </html>
//     `);
//     printWindow.document.close();
//     printWindow.focus();
//     printWindow.print();

//     // Wait for the print window to close before proceeding
//     const checkPrintCompletion = setInterval(() => {
//       if (printWindow.closed) {
//         clearInterval(checkPrintCompletion);
//         console.log("Duplicate print completed. Closing duplicate modal.");
//         setDuplicateModal(false); // Close the duplicate modal
//       }
//     }, 500);
//   };

//   useEffect(() => {
//     const fetchPassTypes = async () => {
//       try {
//         const imei = sessionStorage.getItem('IMEI');
//         const emailID = sessionStorage.getItem('Email');
//         const password = sessionStorage.getItem('Password');
//         const token = sessionStorage.getItem('Token');
//         const siteId = sessionStorage.getItem('SiteId');

//         const response = await axios.post('/newapi/AppServerCall/getPassTypes', null, {
//           params: {
//             imei,
//             emailID,
//             password,
//             token,
//             siteId
//           }
//         });

//         if (response.data?.Data?.passlist && Array.isArray(response.data.Data.passlist)) {
//           setPassTypes(response.data.Data.passlist);
//           const firstPass = response.data.Data.passlist[0] || {};
//           setPassType(firstPass.passType || '');
//           setVehicleType(firstPass.VehicleType || '');
//           setPassAmount(firstPass.passAmount || '');
//           const validityDays = firstPass.ValidityDays || '';
//           setDailyRate(validityDays ? parseFloat(firstPass.passAmount) / parseInt(validityDays) : 0);
//           setEditableAmount(firstPass.passAmount || 0);
//           calculateEndDate(selectDate, validityDays);
//         } else {
//           console.error('Unexpected response data format:', response.data);
//           setPassTypes([]);
//         }
//       } catch (error) {
//         console.error('Error fetching pass types:', error);
//         setPassTypes([]);
//       }
//     };

//     fetchPassTypes();
//   }, []);

//   useEffect(() => {
//     if (passType) {
//       const selectedPass = passTypes.find(pass => pass.passType === passType);
//       if (selectedPass) {
//         const validityDays = selectedPass.ValidityDays;
//         setDailyRate(validityDays ? parseFloat(selectedPass.passAmount) / parseInt(validityDays) : 0);
//         setEditableAmount(selectedPass.passAmount);
//         calculateEndDate(selectDate, validityDays);
//       }
//     }
//   }, [passType, selectDate]);

//   const handlePassTypeChange = (e) => {
//     const selectedPassType = e.target.value;
//     setPassType(selectedPassType);
//     const selectedPass = passTypes.find(pass => pass.passType === selectedPassType);
//     setVehicleType(selectedPass?.VehicleType || '');
//     setPassAmount(selectedPass?.passAmount || '');
//     const validityDays = selectedPass?.ValidityDays || '';
//     setDailyRate(validityDays ? parseFloat(selectedPass.passAmount) / parseInt(validityDays) : 0);
//     setEditableAmount(selectedPass?.passAmount || 0);
//     calculateEndDate(selectDate, validityDays);
//   };

//   const calculateEndDate = (startDate, validityDays) => {
//     if (startDate && validityDays) {
//       const start = new Date(startDate);
//       start.setDate(start.getDate() + parseInt(validityDays));
//       setEndDate(start.toISOString().split('T')[0]);
//     }
//   };

//   const handleDateChange = (e) => {
//     const newEndDate = e.target.value;
//     setEndDate(newEndDate);
//     // calculateEditableAmount(selectDate, newEndDate);
//   };



//     const [lastSuccessMessage, setLastSuccessMessage] = useState(''); // New state to hold persistent message

//   const [paymentModes, setPaymentModes] = useState([]);
//   const [paymentTypes, setPaymentTypes] = useState({});
//   const [paymentTypeIDs, setPaymentTypeIDs] = useState({});
//   const [selectedPaymentMode, setSelectedPaymentMode] = useState('');
//   const [selectedPaymentType, setSelectedPaymentType] = useState('');
//   const [isPaymentDropdownVisible, setIsPaymentDropdownVisible] = useState(false);
//   const [passSubmitted, setPassSubmitted] = useState(false);
//  const [submittedPass, setSubmittedPass] = useState(null); // To store the submitted penalty data
//   const [amount, setAmount] = useState(0);
//     const [paymentStatus, setPaymentStatus] = useState(null); // null, 'processing', 'checking', 'success', 'failed'
//     const [paymentError, setPaymentError] = useState('');


//   // Fetch Payment Types
//   useEffect(() => {
//     const fetchPaymentTypes = async () => {
//       try {
//         const imei = sessionStorage.getItem('IMEI');
//         const emailID = sessionStorage.getItem('Email');
//         const password = sessionStorage.getItem('Password');
//         const token = sessionStorage.getItem('Token');
//         const siteId = sessionStorage.getItem('SiteId');

//         const response = await axios.post('/newapi/AppServerCall/getPaymentTypes', null, {
//           params: { imei, emailID, password, token, siteId },
//         });

//         if (response.data?.Data?.Plist && Array.isArray(response.data.Data.Plist)) {
//           const modes = response.data.Data.Plist.map((item) => item.PaymentMode);
//           const types = response.data.Data.Plist.reduce((acc, item) => {
//             acc[item.PaymentMode] = item.PaymentType;
//             return acc;
//           }, {});
//           const typeIDs = response.data.Data.Plist.reduce((acc, item) => {
//             acc[item.PaymentMode] = item.idPayment;
//             return acc;
//           }, {});

//           setPaymentModes(modes);
//           setPaymentTypes(types);
//           setPaymentTypeIDs(typeIDs);
//         } else {
//           console.error('Unexpected response data format:', response.data);
//           setPaymentModes([]);
//           setPaymentTypes({});
//           setPaymentTypeIDs({});
//         }
//       } catch (error) {
//         console.error('Error fetching Payment Modes:', error);
//         setPaymentModes([]);
//         setPaymentTypes({});
//         setPaymentTypeIDs({});
//       }
//     };

//     fetchPaymentTypes();
//   }, []);

//   const handlePaymentModeChange = (e) => {
//     const mode = e.target.value;
//     setSelectedPaymentMode(mode);
//     setSelectedPaymentType(paymentTypes[mode] || '');
//   };

//   const handleSubmit = async () => {
//     try {
//       // Step 1: Prepare data for the first API call
//       const storedSession = {
//         imei: sessionStorage.getItem('IMEI'),
//         emailID: sessionStorage.getItem('Email'),
//         password: sessionStorage.getItem('Password'),
//         token: sessionStorage.getItem('Token'),
//         siteId: sessionStorage.getItem('SiteId'),
//         deviceId: sessionStorage.getItem('DeviceId'),
//         userId: sessionStorage.getItem('IdCustomer'),
//         vehNo: vehicleNumber,
//         passType,
//         startdate: selectDate,
//         endDate: endDate,
//         passAmount: editableAmount,
//         vehicleType,
//         personName: vehicleUserName,
//         companyName,
//         contactno,
//         personemailID: email || '',
//         designation: designation || ''
//       };
  
//       // Step 2: First API call
//       const passResponse = await axios.post('/newapi/AppServerCall/passDetails', null, {
//         params: storedSession,
//       });
  
//       const response = passResponse.data;
//       const passData = response.Data;
  
//       // Step 3: Handle null data or expired pass
//       if (!passData) {
//         throw new Error(response.Message || "Unknown error occurred.");
//       }
  
//       // Step 4: Handle duplicate pass
//       if (!passData.PassNumber) {
//         throw new Error('Pass already generated in the system');
//       }
  
//       // Step 5: Process valid pass
//       const responseAmount = parseFloat(passData.passAmonut || 0);
//       setAmount(responseAmount);
  
//       setVehicleDetails(passData);
//       setSubmittedPass(passData);
//       setPassSubmitted(true);
  
//       if (responseAmount === 0) {
//         setModal(true); // Open modal
//         setTimeout(() => {
//           resetForm();
//         }, 2000);
//       }
  
//     } catch (error) {
//       console.error('Error in submission process:', error);
//       alert(`Error: ${error.message}`);
//     }
//   };
  
  
  
  
  
  
  
  
  

// const handlePayment = async () => {
//   setLoading(true);
//   setPaymentStatus('processing');
//   setPaymentError('');
//   setLastSuccessMessage('');

//   try {
//     if (!submittedPass) {
//       throw new Error('Pass data not available');
//     }

//     if (!selectedPaymentMode) {
//       throw new Error('Please select payment mode');
//     }

//     const token = sessionStorage.getItem('Token');
//     const paymentTypeID = paymentTypeIDs[selectedPaymentMode];

//     const paymentResponse = await axios.post('/newapi/AppServerCall/submitResponse', null, {
//       params: {
//         token,
//         ReceiptNo: submittedPass.PassNumber,
//         CauseType: 'PASS',
//         ReceiptType: 'pass',
//         paymenttypeID: paymentTypeID,
//       },
//       timeout: 5000 // Set timeout to prevent hanging
//     });

//     if (selectedPaymentMode === 'Cash') {
//       if (["Transaction Response Submitted Door Open Successfully.", 
//            "Transaction Response Submitted Door Access Not Yet.",
//            "Transaction Response Submitted Successfully."].includes(paymentResponse.data?.Message)) {
//         setPaymentStatus('success');
//         setLastSuccessMessage('✅ Payment successful!');
//         setModal(true);
//         setTimeout(() => {
//           resetForm();
//         }, 2000);
//       } else {
//         throw new Error(paymentResponse.data?.Message || "Cash payment submission failed");
//       }
//     }  else {
//       if (paymentResponse.data?.Message === 'Transaction Response Pending.......') {
//         setPaymentStatus('checking');
//         // Start status check but don't wait for it
//         checkTransactionStatus(submittedPass.PassNumber, paymentTypeID);
//       } else {
//         throw new Error(paymentResponse.data?.Message || "Payment submission failed");
//       }
//     }
//   } catch (error) {
//     console.error('Error in handlePayment:', error);
//     setPaymentStatus('failed');
//     setPaymentError(error.message);
//   } finally {
//     setLoading(false);
//   }
// };

// const checkTransactionStatus = async (receiptNum, paymentTypeID) => {
//   const token = sessionStorage.getItem('Token');
//   const maxAttempts = 10; // Limit retry attempts
//   let attempts = 0;

//   while (attempts < maxAttempts) {
//     try {
//       const response = await axios.post('/newapi/AppServerCall/CheckTransactionStatus', null, {
//         params: {
//           ReceiptNum: receiptNum,
//           token,
//           paymenttypeID: paymentTypeID
//         },
//         timeout: 3000 // Shorter timeout
//       });

//       if (response.data?.TransMessage === "Successful") {
//         setPaymentStatus('success');
//         setLastSuccessMessage('Payment successful!');
     
//         return;
//       } else if (response.data?.TransMessage === "Pending") {
//         attempts++;
//         await new Promise(resolve => setTimeout(resolve, 1000));
//       } else {
//         throw new Error(response.data?.TransMessage || "Transaction failed");
//       }
//     } catch (error) {
//       console.error('Transaction check error:', error);
//       attempts++;
//       if (attempts >= maxAttempts) {
//         setPaymentStatus('failed');
//         setPaymentError('Transaction verification timeout');
//         return;
//       }
//       await new Promise(resolve => setTimeout(resolve, 1000));
//     }
//   }
// };

// const resetForm = () => {
//   setTimeout(() => {
//     setVehicleNumber('');
//     setSelectDate('');
//     setPassType(passTypes.length > 0 ? passTypes[0].passType : '');
//     setVehicleUserName('');
//     setCompanyName('');
//     setContactno('');
//     setEditableAmount('');
//     setPassSubmitted(false);
//     setPaymentStatus(null);
//     setSelectedPaymentMode('');
//   }, 1000);
// };


//   return (
//     <Container>
//       <Row className="justify-content-center">

//         <Col md="10">
//           {success && (
//             <div className="success-overlay">
//               <img src={successgif} alt="Success" className="success-gif" />
//             </div>
//           )}
//           <Card className='formcard'>
//             <CardBody>
//               <CardTitle tag="h6" className="cardt text-center">Pass</CardTitle>
//               <Row>
//                 <Col md={6}>
//                   <FormGroup>
//                     <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="passType">Pass Type</Label>
//                     <Input
//                       type="select"
//                       id="passType"
//                       value={passType}
//                       style={{ fontSize: '14px' }}
//                       onChange={handlePassTypeChange}
//                     >
//                       {passTypes.map((type, index) => (
//                         <option key={index} value={type.passType}>
//                           {type.passType}
//                         </option>
//                       ))}
//                     </Input>

//                   </FormGroup>
//                 </Col>
//                 <Col md={6}>
//                   <FormGroup>
//                     <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="vehicleNumber">Vehicle Number</Label>
//                     <Input
//                       id="vehicleNumber"
//                       style={{ fontSize: '14px' }}
//                       value={vehicleNumber}
//                       onChange={(e) => setVehicleNumber(e.target.value)}
//                       placeholder="Enter Vehicle No"
//                     />
//                   </FormGroup>
//                 </Col>

//               </Row>


//               <Row>
//                 <Col md={6}>
//                   <FormGroup>
//                     <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="selectDate">Start Date</Label>
//                     <Input
//                       type="date"
//                       id="selectDate"
//                       value={selectDate}
//                       style={{ fontSize: '14px' }}
//                       onChange={(e) => {
//                         setSelectDate(e.target.value);
//                         calculateEndDate(e.target.value, passTypes.find(pass => pass.passType === passType)?.ValidityDays);
//                       }}
//                     />
//                   </FormGroup>
//                 </Col>
//                 <Col md={6}>
//                   <FormGroup>
//                     <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="endDate">End Date</Label>
//                     <Input
//                       type="date"
//                       style={{ fontSize: '14px' }}
//                       id="endDate"
//                       value={endDate}
//                       onChange={handleDateChange}
//                     />
//                   </FormGroup>
//                 </Col>

//                 <Col md={6}>

//                   <FormGroup>
//                     <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="vehicleUserName">Vehicle User Name</Label>
//                     <Input
//                       id="vehicleUserName"
//                       style={{ fontSize: '14px' }}
//                       value={vehicleUserName}
//                       placeholder="Enter Vehicle User Name"
//                       onChange={(e) => setVehicleUserName(e.target.value)}
//                     />
//                   </FormGroup>
//                   <FormGroup>
//                     <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="contactno">Contact Number</Label>
//                     <Input
//                       id="contactno"
//                       value={contactno}
//                       style={{ fontSize: '14px' }}
//                       placeholder="Enter Contact No"
//                       onChange={(e) => setContactno(e.target.value)}
//                     />
//                   </FormGroup>
//                 </Col>
//                 <Col md={6}>
//                   <FormGroup>
//                     <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="editableAmount">Amount</Label>
//                     <Input
//                       type="number"
//                       id="editableAmount"
//                       value={editableAmount}
//                       style={{ fontSize: '14px' }}
//                       onChange={(e) => setEditableAmount(e.target.value)}
//                     />
//                   </FormGroup>
//                   <FormGroup>
//                     <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="companyName">Company Name</Label>
//                     <Input
//                       id="companyName"
//                       value={companyName}
//                       style={{ fontSize: '14px' }}
//                       placeholder="Enter Company Name"
//                       onChange={(e) => setCompanyName(e.target.value)}
//                     />
//                   </FormGroup>

//                 </Col>
//               </Row>
             

//               <div className="d-flex justify-content-start">
//                        <Button
//                          color="primary"
//                          size="sm"
//                          onClick={handleSubmit}
//                          disabled={passSubmitted}
//                        >
//                          Submit Pass
//                        </Button>
                       
//                        {passSubmitted && (
//                          <span className=" mb-3 text-center fw-bold ms-2 text-success" style={{ alignSelf: 'center',fontSize:'14px' }}>
                         
//                            Pass submitted successfully
//                          </span>
//                        )}
//                      </div>
//  {/* Payment section */}
//         {passSubmitted && amount > 0 && (
//           <>
//             <FormGroup className="mt-3">
//               <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="paymentMode">
//                 Payment Mode
//               </Label>
//               <Input 
//                 type="select" 
//                 id="paymentMode" 
//                 style={{ fontSize: '14px' }} 
//                 value={selectedPaymentMode} 
//                 onChange={handlePaymentModeChange}
//               >
//                 <option value="">Select Payment Mode</option>
//                 {paymentModes.map((mode, index) => (
//                   <option key={index} value={mode}>{mode}</option>
//                 ))}
//               </Input>
//             </FormGroup>

//             {/* Payment status */}
//              {paymentStatus && (
//   <div
//     className={`mb-3 text-center fw-bold`}
//     style={{
//       fontSize: '13px',
//       color:
//         paymentStatus === 'failed'
//           ? 'red'
//           : paymentStatus === 'success'
//           ? 'green'
//           : 'inherit',
//     }}
//   >
//     {paymentStatus === 'processing' && (
//       <>
//         <div
//           className="spinner-border spinner-border-sm text-primary me-2"
//           role="status"
//         />
//         Processing payment...
//       </>
//     )}
//     {paymentStatus === 'checking' && (
//       <>
//         <div
//           className="spinner-border spinner-border-sm text-primary me-2"
//           role="status"
//         />
//         Verifying transaction...
//       </>
//     )}
//     {paymentStatus === 'success' && (
//       <>
//         <i className="bi bi-check-circle-fill me-2" />
//         Payment successful!
//       </>
//     )}
//     {paymentStatus === 'failed' && (
//       <>
//         <i className="bi bi-x-circle-fill me-2" />
//         {paymentError || 'Payment failed'}
//       </>
//     )}
//   </div>
// )}

//             {/* Pay button */}
//             <div className="d-flex justify-content-start">
//               <Button 
//                 color="primary" 
//                 size="sm" 
//                 onClick={handlePayment} 
//                 disabled={!selectedPaymentMode || paymentStatus === 'processing'}
//               >
//                 {paymentStatus === 'processing' ? (
//                   <>
//                     <div className="spinner-border spinner-border-sm me-2" role="status" />
//                     Processing...
//                   </>
//                 ) : (
//                   'Make Payment'
//                 )}
//               </Button>
//             </div>
//           </>
//         )}

//             </CardBody>
//           </Card>
//         </Col>
//       </Row>

//       <Modal isOpen={modal} toggle={() => setModal(!modal)}>
//         <ModalHeader toggle={() => setModal(!modal)}>Vehicle In Details</ModalHeader>
//         <ModalBody>
//           <div id="printable-receipt" ref={receiptRef} className="receipt">
//             {/* <img src={mplus} height="80" width="150" className="center-image" alt="Logo" /> */}
//             {logoSrc ? (
//               <img
//                 src={logoSrc}
//                 alt="Company Logo"
//                 height="70" width="90" className="center-image"
//               />
//             ) : (
//               <div>Loading logo...</div>
//             )}
//             <div className="receipt-description">
//               <p style={{ margin: '3px' }}>
//                 <strong>{sessionStorage.getItem('SiteName')}</strong>
//               </p>
//               <p style={{ margin: '3px' }}>MANAGED BY</p>
//               <p>
//                 <strong>{companyNa}</strong>
//               </p>
//             </div>


//             <h4 className="receipt-title">
//               <strong> MONTHLY PASS RECEIPT</strong> {/* Underlined via CSS */}

//             </h4>
//             <div className="receipt-item">
//               <p>Vehicle Number:<strong> {vehicleDetails?.vehno || ''} </strong></p>
//               <p>PassNumber:<strong> {vehicleDetails?.PassNumber || ''} </strong></p>
//               <p>Pass Amount:<strong> {vehicleDetails?.passAmonut || ''} </strong></p>
//               <p>Pass Type:<strong> {vehicleDetails?.passType || ''} </strong></p>
//               <p>Pass Validity days:<strong> {vehicleDetails?.passValiditydays || ''} </strong></p>
//               <p>Pass holder Name:<strong> {vehicleDetails?.passholderName || ''} </strong></p>
//               <p>Start date:<strong> {vehicleDetails?.startdate || ''} </strong></p>
//               <p>End date:<strong> {vehicleDetails?.Enddate || ''} </strong></p>

//             </div>
//             <p className="receipt-footer">
//               <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
//                 We are not responsible for any vehicle damage or theft. Vehicles are parked at the
//                 owners risk. This receipt is valid for single-use only.
//               </span>
//             </p>
//             {/* QR Code */}
//             <div className="qrcode-container" style={{ textAlign: 'center' }}>
//               <QRCode value={vehicleDetails.PassNumber || ''} size={100} />
//             </div>
//           </div>
//         </ModalBody>
//         <ModalFooter>
//           <Button color="primary" onClick={printReceipt}>
//             Print
//           </Button>
//           <Button color="secondary" onClick={() => setModal(!modal)}>Cancel</Button>
//         </ModalFooter>
//       </Modal>
//       <Modal isOpen={duplicateModal} toggle={() => setModal(!duplicateModal)}>
//         <ModalHeader toggle={() => setModal(!duplicateModal)}>Vehicle In Details</ModalHeader>
//         <ModalBody>
//           <div id="printable-receipt-duplicate" ref={duplicateReceiptRef} className="receipt">
//             {/* <img src={mplus} height="80" width="150" className="center-image" alt="Logo" /> */}
//             {logoSrc ? (
//               <img
//                 src={logoSrc}
//                 alt="Company Logo"
//                 height="70" width="90" className="center-image"
//               />
//             ) : (
//               <div>Loading logo...</div>
//             )}
//             <div className="receipt-description">
//               <p style={{ margin: '3px' }}>
//                 <strong>{vehicleDetails.siteName}</strong>
//               </p>
//               <p style={{ margin: '3px' }}>MANAGED BY</p>
//               <p>
//                 <strong>{companyNa}</strong>
//               </p>
//             </div>


//             <h4 className="receipt-title">
//               <strong> MONTHLY PASS RECEIPT DUPLICATE</strong> {/* Underlined via CSS */}

//             </h4>
//             <div className="receipt-item">
//               <p>Vehicle Number:<strong> {vehicleDetails?.vehno || ''} </strong></p>
//               <p>PassNumber:<strong> {vehicleDetails?.PassNumber || ''} </strong></p>
//               <p>Pass Amount:<strong> {vehicleDetails?.passAmonut || ''} </strong></p>
//               <p>Pass Type:<strong> {vehicleDetails?.passType || ''} </strong></p>
//               <p>Pass Validity days:<strong> {vehicleDetails?.passValiditydays || ''} </strong></p>
//               <p>Pass holder Name:<strong> {vehicleDetails?.passholderName || ''} </strong></p>
//               <p>Start date:<strong> {vehicleDetails?.startdate || ''} </strong></p>
//               <p>End date:<strong> {vehicleDetails?.Enddate || ''} </strong></p>

//             </div>
//             <p className="receipt-footer">
//               <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
//                 We are not responsible for any vehicle damage or theft. Vehicles are parked at the
//                 owners risk. This receipt is valid for single-use only.
//               </span>
//             </p>
//             {/* QR Code */}
//             <div className="qrcode-container" style={{ textAlign: 'center' }}>
//               <QRCode value={vehicleDetails.PassNumber || ''} size={100} />
//             </div>
//           </div>
//         </ModalBody>
//         <ModalFooter>
//           <Button color="primary" onClick={printDuplicateReceipt}>
//             Print Duplicate
//           </Button>
//           <Button color="secondary" onClick={() => setDuplicateModal(!duplicateModal)}>Cancel</Button>
//         </ModalFooter>
//       </Modal>
//     </Container>
//   );
// };

// export default Pass;






import React, { useState, useEffect, useRef } from 'react';
import {
  Button, Input, Container, Row, Col, FormGroup, Label, Card, CardBody, CardTitle, Modal, ModalHeader, ModalBody, ModalFooter
} from 'reactstrap';
import axios from 'axios';
import successgif from '../../../assets/images/succsessful2.gif';
import '../../../assets/css/successgif.css';
import QRCode from 'react-qr-code'; // Import QRCode
import mplus from "../../../assets/images/mplus.png";

const Pass = () => {
  const [vehicleType, setVehicleType] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [selectDate, setSelectDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [passType, setPassType] = useState('');
  const [passTypes, setPassTypes] = useState([]);
  const [passAmount, setPassAmount] = useState('');
  const [dailyRate, setDailyRate] = useState(0);
  const [editableAmount, setEditableAmount] = useState(0);
  const [vehicleUserName, setVehicleUserName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [contactno, setContactno] = useState('');
  const [email, setEmail] = useState(null);
  const [designation, setDesignation] = useState(null);
  const [success, setSuccess] = useState(false);
  const [vehicleDetails, setVehicleDetails] = useState({});
  const [modal, setModal] = useState(false);
  const [duplicateModal, setDuplicateModal] = useState(false);
  const receiptRef = useRef(null);
  const duplicateReceiptRef = useRef(null);
  const [loading, setLoading] = useState(false);


  const [logoSrc, setLogoSrc] = useState(null); // For dynamic logo
  const [companyNa, setCompanyNa] = useState("");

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
          setCompanyNa(company.CompanyNa);
        }
      } catch (error) {
        console.error('Error fetching company logo:', error);
      }
    };

    fetchLogoData();
  }, []);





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

  const printDuplicateReceipt = () => {
    const printWindow = window.open("", "", "width=800,height=600");
    printWindow.document.open();
    printWindow.document.write(`
      <html>
        <head>
          <title>Print Duplicate Receipt</title>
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
          ${duplicateReceiptRef.current.innerHTML}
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
        console.log("Duplicate print completed. Closing duplicate modal.");
        setDuplicateModal(false); // Close the duplicate modal
      }
    }, 500);
  };

  useEffect(() => {
    const fetchPassTypes = async () => {
      try {
        const imei = sessionStorage.getItem('IMEI');
        const emailID = sessionStorage.getItem('Email');
        const password = sessionStorage.getItem('Password');
        const token = sessionStorage.getItem('Token');
        const siteId = sessionStorage.getItem('SiteId');

        const response = await axios.post('/newapi/AppServerCall/getPassTypes', null, {
          params: {
            imei,
            emailID,
            password,
            token,
            siteId
          }
        });

        if (response.data?.Data?.passlist && Array.isArray(response.data.Data.passlist)) {
          setPassTypes(response.data.Data.passlist);
          const firstPass = response.data.Data.passlist[0] || {};
          setPassType(firstPass.passType || '');
          setVehicleType(firstPass.VehicleType || '');
          setPassAmount(firstPass.passAmount || '');
          const validityDays = firstPass.ValidityDays || '';
          setDailyRate(validityDays ? parseFloat(firstPass.passAmount) / parseInt(validityDays) : 0);
          setEditableAmount(firstPass.passAmount || 0);
          calculateEndDate(selectDate, validityDays);
        } else {
          console.error('Unexpected response data format:', response.data);
          setPassTypes([]);
        }
      } catch (error) {
        console.error('Error fetching pass types:', error);
        setPassTypes([]);
      }
    };

    fetchPassTypes();
  }, []);

  useEffect(() => {
    if (passType) {
      const selectedPass = passTypes.find(pass => pass.passType === passType);
      if (selectedPass) {
        const validityDays = selectedPass.ValidityDays;
        setDailyRate(validityDays ? parseFloat(selectedPass.passAmount) / parseInt(validityDays) : 0);
        setEditableAmount(selectedPass.passAmount);
        calculateEndDate(selectDate, validityDays);
      }
    }
  }, [passType, selectDate]);

  const handlePassTypeChange = (e) => {
    const selectedPassType = e.target.value;
    setPassType(selectedPassType);
    const selectedPass = passTypes.find(pass => pass.passType === selectedPassType);
    setVehicleType(selectedPass?.VehicleType || '');
    setPassAmount(selectedPass?.passAmount || '');
    const validityDays = selectedPass?.ValidityDays || '';
    setDailyRate(validityDays ? parseFloat(selectedPass.passAmount) / parseInt(validityDays) : 0);
    setEditableAmount(selectedPass?.passAmount || 0);
    calculateEndDate(selectDate, validityDays);
  };

  const calculateEndDate = (startDate, validityDays) => {
    if (startDate && validityDays) {
      const start = new Date(startDate);
      start.setDate(start.getDate() + parseInt(validityDays));
      setEndDate(start.toISOString().split('T')[0]);
    }
  };

  const handleDateChange = (e) => {
    const newEndDate = e.target.value;
    setEndDate(newEndDate);
    // calculateEditableAmount(selectDate, newEndDate);
  };



    const [lastSuccessMessage, setLastSuccessMessage] = useState(''); // New state to hold persistent message

  const [paymentModes, setPaymentModes] = useState([]);
  const [paymentTypes, setPaymentTypes] = useState({});
  const [paymentTypeIDs, setPaymentTypeIDs] = useState({});
  const [selectedPaymentMode, setSelectedPaymentMode] = useState('');
  const [selectedPaymentType, setSelectedPaymentType] = useState('');
  const [isPaymentDropdownVisible, setIsPaymentDropdownVisible] = useState(false);
  const [passSubmitted, setPassSubmitted] = useState(false);
 const [submittedPass, setSubmittedPass] = useState(null); // To store the submitted penalty data
  const [amount, setAmount] = useState(0);
    const [paymentStatus, setPaymentStatus] = useState(null); // null, 'processing', 'checking', 'success', 'failed'
    const [paymentError, setPaymentError] = useState('');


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

  const handlePaymentModeChange = (e) => {
    const mode = e.target.value;
    setSelectedPaymentMode(mode);
    setSelectedPaymentType(paymentTypes[mode] || '');
  };

const handleSubmit = async () => {
  try {
    // Step 1: Prepare data for the first API call
    const storedSession = {
      imei: sessionStorage.getItem('IMEI'),
      emailID: sessionStorage.getItem('Email'),
      password: sessionStorage.getItem('Password'),
      token: sessionStorage.getItem('Token'),
      siteId: sessionStorage.getItem('SiteId'),
      deviceId: sessionStorage.getItem('DeviceId'),
      userId: sessionStorage.getItem('IdCustomer'),
      vehNo: vehicleNumber,
      passType,
      startdate: selectDate,
      endDate: endDate,
      passAmount: editableAmount,
      vehicleType,
      personName: vehicleUserName,
      companyName,
      contactno,
      personemailID: email || '',
      designation: designation || ''
    };

    // Step 2: First API call
    const passResponse = await axios.post('/newapi/AppServerCall/passDetails', null, {
      params: storedSession,
    });

    const response = passResponse.data;
    const passData = response.Data;

    // Step 3: Handle null data or expired pass
    if (!passData) {
      throw new Error(response.Message || "Unknown error occurred.");
    }

    // Step 4: Handle duplicate pass
    if (!passData.PassNumber) {
      throw new Error('Pass already generated in the system');
    }

    // Step 5: Process valid pass
    const responseAmount = parseFloat(passData.passAmonut || 0);
    setAmount(responseAmount);

    setVehicleDetails(passData);
    setSubmittedPass(passData);
    setPassSubmitted(true);

    // If amount is 0, automatically process as Cash payment
    if (responseAmount === 0) {
      setSelectedPaymentMode('Cash'); // Set payment mode to Cash
      setPaymentStatus('processing');
      
      try {
        const token = sessionStorage.getItem('Token');
        const paymentTypeID = paymentTypeIDs['Cash']; // Get Cash payment ID

        const paymentResponse = await axios.post('/newapi/AppServerCall/submitResponse', null, {
          params: {
            token,
            ReceiptNo: passData.PassNumber,
            CauseType: 'PASS',
            ReceiptType: 'pass',
            paymenttypeID: paymentTypeID,
          },
          timeout: 5000
        });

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
      } catch (error) {
        console.error('Error in automatic Cash payment:', error);
        setPaymentStatus('failed');
        setPaymentError(error.message);
      }
    }

  } catch (error) {
    console.error('Error in submission process:', error);
    alert(`Error: ${error.message}`);
  }
};
  
  
  
  
  
  
  
  
  

const handlePayment = async () => {
  setLoading(true);
  setPaymentStatus('processing');
  setPaymentError('');
  setLastSuccessMessage('');

  try {
    if (!submittedPass) {
      throw new Error('Pass data not available');
    }

    if (!selectedPaymentMode) {
      throw new Error('Please select payment mode');
    }

    const token = sessionStorage.getItem('Token');
    const paymentTypeID = paymentTypeIDs[selectedPaymentMode];

    const paymentResponse = await axios.post('/newapi/AppServerCall/submitResponse', null, {
      params: {
        token,
        ReceiptNo: submittedPass.PassNumber,
        CauseType: 'PASS',
        ReceiptType: 'pass',
        paymenttypeID: paymentTypeID,
      },
      timeout: 5000 // Set timeout to prevent hanging
    });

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
    }  else {
      if (paymentResponse.data?.Message === 'Transaction Response Pending.......') {
        setPaymentStatus('checking');
        // Start status check but don't wait for it
        checkTransactionStatus(submittedPass.PassNumber, paymentTypeID);
      } else {
        throw new Error(paymentResponse.data?.Message || "Payment submission failed");
      }
    }
  } catch (error) {
    console.error('Error in handlePayment:', error);
    setPaymentStatus('failed');
    setPaymentError(error.message);
  } finally {
    setLoading(false);
  }
};

const checkTransactionStatus = async (receiptNum, paymentTypeID) => {
  const token = sessionStorage.getItem('Token');
  const maxAttempts = 10; // Limit retry attempts
  let attempts = 0;

  while (attempts < maxAttempts) {
    try {
      const response = await axios.post('/newapi/AppServerCall/CheckTransactionStatus', null, {
        params: {
          ReceiptNum: receiptNum,
          token,
          paymenttypeID: paymentTypeID
        },
        timeout: 3000 // Shorter timeout
      });

      if (response.data?.TransMessage === "Successful") {
        setPaymentStatus('success');
        setLastSuccessMessage('Payment successful!');
     
        return;
      } else if (response.data?.TransMessage === "Pending") {
        attempts++;
        await new Promise(resolve => setTimeout(resolve, 1000));
      } else {
        throw new Error(response.data?.TransMessage || "Transaction failed");
      }
    } catch (error) {
      console.error('Transaction check error:', error);
      attempts++;
      if (attempts >= maxAttempts) {
        setPaymentStatus('failed');
        setPaymentError('Transaction verification timeout');
        return;
      }
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
};

const resetForm = () => {
  setTimeout(() => {
    setVehicleNumber('');
    setSelectDate('');
    setPassType(passTypes.length > 0 ? passTypes[0].passType : '');
    setVehicleUserName('');
    setCompanyName('');
    setContactno('');
    setEditableAmount('');
    setPassSubmitted(false);
    setPaymentStatus(null);
    setSelectedPaymentMode('');
  }, 1000);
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
              <CardTitle tag="h6" className="cardt text-center">Pass</CardTitle>
              <Row>
                <Col md={6}>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="passType">Pass Type</Label>
                    <Input
                      type="select"
                      id="passType"
                      value={passType}
                      style={{ fontSize: '14px' }}
                      onChange={handlePassTypeChange}
                    >
                      {passTypes.map((type, index) => (
                        <option key={index} value={type.passType}>
                          {type.passType}
                        </option>
                      ))}
                    </Input>

                  </FormGroup>
                </Col>
                <Col md={6}>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="vehicleNumber">Vehicle Number</Label>
                    <Input
                      id="vehicleNumber"
                      style={{ fontSize: '14px' }}
                      value={vehicleNumber}
                      onChange={(e) => setVehicleNumber(e.target.value)}
                      placeholder="Enter Vehicle No"
                    />
                  </FormGroup>
                </Col>

              </Row>


              <Row>
                <Col md={6}>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="selectDate">Start Date</Label>
                    <Input
                      type="date"
                      id="selectDate"
                      value={selectDate}
                      style={{ fontSize: '14px' }}
                      onChange={(e) => {
                        setSelectDate(e.target.value);
                        calculateEndDate(e.target.value, passTypes.find(pass => pass.passType === passType)?.ValidityDays);
                      }}
                    />
                  </FormGroup>
                </Col>
                <Col md={6}>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="endDate">End Date</Label>
                    <Input
                      type="date"
                      style={{ fontSize: '14px' }}
                      id="endDate"
                      value={endDate}
                      onChange={handleDateChange}
                    />
                  </FormGroup>
                </Col>

                <Col md={6}>

                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="vehicleUserName">Vehicle User Name</Label>
                    <Input
                      id="vehicleUserName"
                      style={{ fontSize: '14px' }}
                      value={vehicleUserName}
                      placeholder="Enter Vehicle User Name"
                      onChange={(e) => setVehicleUserName(e.target.value)}
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="contactno">Contact Number</Label>
                    <Input
                      id="contactno"
                      value={contactno}
                      style={{ fontSize: '14px' }}
                      placeholder="Enter Contact No"
                      onChange={(e) => setContactno(e.target.value)}
                    />
                  </FormGroup>
                </Col>
                <Col md={6}>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="editableAmount">Amount</Label>
                    <Input
                      type="number"
                      id="editableAmount"
                      value={editableAmount}
                      style={{ fontSize: '14px' }}
                      onChange={(e) => setEditableAmount(e.target.value)}
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label style={{ fontSize: "15px", fontWeight: 'bold' }} for="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={companyName}
                      style={{ fontSize: '14px' }}
                      placeholder="Enter Company Name"
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </FormGroup>

                </Col>
              </Row>
             

              <div className="d-flex justify-content-start">
                       <Button
                         color="primary"
                         size="sm"
                         onClick={handleSubmit}
                         disabled={passSubmitted}
                       >
                         Submit Pass
                       </Button>
                       
                       {passSubmitted && (
                         <span className=" mb-3 text-center fw-bold ms-2 text-success" style={{ alignSelf: 'center',fontSize:'14px' }}>
                         
                           Pass submitted successfully
                         </span>
                       )}
                     </div>
 {/* Payment section */}
        {passSubmitted && amount > 0 && (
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

            </CardBody>
          </Card>
        </Col>
      </Row>

      <Modal isOpen={modal} toggle={() => setModal(!modal)}>
        <ModalHeader toggle={() => setModal(!modal)}>Vehicle In Details</ModalHeader>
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
                <strong>{companyNa}</strong>
              </p>
            </div>


            <h4 className="receipt-title">
              <strong> MONTHLY PASS RECEIPT</strong> {/* Underlined via CSS */}

            </h4>
            <div className="receipt-item">
              <p>Vehicle Number:<strong> {vehicleDetails?.vehno || ''} </strong></p>
              <p>PassNumber:<strong> {vehicleDetails?.PassNumber || ''} </strong></p>
              <p>Pass Amount:<strong> {vehicleDetails?.passAmonut || ''} </strong></p>
              <p>Pass Type:<strong> {vehicleDetails?.passType || ''} </strong></p>
              <p>Pass Validity days:<strong> {vehicleDetails?.passValiditydays || ''} </strong></p>
              <p>Pass holder Name:<strong> {vehicleDetails?.passholderName || ''} </strong></p>
              <p>Start date:<strong> {vehicleDetails?.startdate || ''} </strong></p>
              <p>End date:<strong> {vehicleDetails?.Enddate || ''} </strong></p>

            </div>
            <p className="receipt-footer">
              <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
                We are not responsible for any vehicle damage or theft. Vehicles are parked at the
                owners risk. This receipt is valid for single-use only.
              </span>
            </p>
            {/* QR Code */}
            <div className="qrcode-container" style={{ textAlign: 'center' }}>
              <QRCode value={vehicleDetails.PassNumber || ''} size={100} />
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
      <Modal isOpen={duplicateModal} toggle={() => setModal(!duplicateModal)}>
        <ModalHeader toggle={() => setModal(!duplicateModal)}>Vehicle In Details</ModalHeader>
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
                <strong>{vehicleDetails.siteName}</strong>
              </p>
              <p style={{ margin: '3px' }}>MANAGED BY</p>
              <p>
                <strong>{companyNa}</strong>
              </p>
            </div>


            <h4 className="receipt-title">
              <strong> MONTHLY PASS RECEIPT DUPLICATE</strong> {/* Underlined via CSS */}

            </h4>
            <div className="receipt-item">
              <p>Vehicle Number:<strong> {vehicleDetails?.vehno || ''} </strong></p>
              <p>PassNumber:<strong> {vehicleDetails?.PassNumber || ''} </strong></p>
              <p>Pass Amount:<strong> {vehicleDetails?.passAmonut || ''} </strong></p>
              <p>Pass Type:<strong> {vehicleDetails?.passType || ''} </strong></p>
              <p>Pass Validity days:<strong> {vehicleDetails?.passValiditydays || ''} </strong></p>
              <p>Pass holder Name:<strong> {vehicleDetails?.passholderName || ''} </strong></p>
              <p>Start date:<strong> {vehicleDetails?.startdate || ''} </strong></p>
              <p>End date:<strong> {vehicleDetails?.Enddate || ''} </strong></p>

            </div>
            <p className="receipt-footer">
              <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
                We are not responsible for any vehicle damage or theft. Vehicles are parked at the
                owners risk. This receipt is valid for single-use only.
              </span>
            </p>
            {/* QR Code */}
            <div className="qrcode-container" style={{ textAlign: 'center' }}>
              <QRCode value={vehicleDetails.PassNumber || ''} size={100} />
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={printDuplicateReceipt}>
            Print Duplicate
          </Button>
          <Button color="secondary" onClick={() => setDuplicateModal(!duplicateModal)}>Cancel</Button>
        </ModalFooter>
      </Modal>
    </Container>
  );
};

export default Pass;

