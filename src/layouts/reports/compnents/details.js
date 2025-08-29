// import React, { useState, useRef } from 'react';
// import { Container, Row, Col, Card, CardBody, CardTitle, FormGroup, Label, Input, Button, Table } from 'reactstrap';
// import axios from 'axios';
// import '../css/tab.css'; // Import your CSS file for custom styling
// import mplus from "../../../assets/images/mplus.png";
// import '../../../assets/css/successgif.css';
// import jsPDF from "jspdf";
// import html2canvas from 'html2canvas';
// const Details = () => {
//   const [search, setSearch] = useState('');
//   const [reprintData, setReprintData] = useState(null);
//   const receiptRef = useRef(null);
//   const handleShowReports = async () => {
//     try {
//       const imei = sessionStorage.getItem('IMEI');
//       const emailID = sessionStorage.getItem('Email');
//       const password = sessionStorage.getItem('Password');
//       const token = sessionStorage.getItem('Token');

//       if (!imei || !emailID || !password || !token) {
//         console.error('Required session parameters are missing');
//         return;
//       }

//       const url = `/newapi/AppServerCall/getReprint`;
//       const data = {
//         imei,
//         emailID,
//         password,
//         token,
//         search
//       };

//       const response = await axios.post(url, data);

//       console.log('Reprint data:', response.data);
//       setReprintData(response.data);
//     } catch (error) {
//       console.error('Error fetching reprint data:', error);
//     }
//   };

//   const printReceipt = () => {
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
//             .receipt-item p {
//               font-size: 12px;
//               margin: 1px 0;
//               line-height: 1.1;
//               white-space: nowrap;
//               position: relative;
//             }
//             .receipt-item p:last-of-type {
//               padding-bottom: 10px;
//               border-bottom: 1px solid #000;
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
//     printWindow.onafterprint = () => {
//       setModal(false);
//       setTimeout(() => {
//         setDuplicateModal(true);
//       }, 1000);
//       // Close the window after printing
//       printWindow.close();
//     };
//   };


//   const generatePDF = (receiptRef) => {
//     const receiptElement = receiptRef.current;

//     // Add padding/margin to the receipt element
//     const originalStyle = receiptElement.style.cssText;
//     receiptElement.style.padding = '10px';
//     receiptElement.style.margin = '10px';
//     receiptElement.style.boxSizing = 'border-box';

//     html2canvas(receiptElement, { scale: 2 }).then((canvas) => {
//       const imgData = canvas.toDataURL('image/png');
//       const pdf = new jsPDF();
//       const imgWidth = 210;
//       const pageHeight = 295;
//       const imgHeight = (canvas.height * imgWidth) / canvas.width;
//       let heightLeft = imgHeight;

//       let position = 0;

//       pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
//       heightLeft -= pageHeight;

//       while (heightLeft >= 0) {
//         position = heightLeft - imgHeight;
//         pdf.addPage();
//         pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
//         heightLeft -= pageHeight;
//       }

//       pdf.save('Details Report.pdf');

//       // Reset the style after generating the PDF
//       receiptElement.style.cssText = originalStyle;
//     });
//   };

//   return (
//     <Container>
//       <Row className="justify-content-center">
//         <Col md="8">
//           <Card className='formcard'>
//             <CardBody>
//               <CardTitle tag="h6" className="cardt text-center">Details</CardTitle>
//               <FormGroup>
//                 <Label style={{ fontSize: '18px' }} for="search">Search</Label>
//                 <Input
//                   type="text"
//                   id="search"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Enter search parameter"
//                 />
//               </FormGroup>
//               <Button className='mybutton' color="info" block onClick={handleShowReports}>Show Reports</Button>
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>

//       {reprintData && reprintData.ShResult === 100 && (
//         <Row className="justify-content-center mt-4">
//           <Col md="8">
//             <Card>
//               <CardBody>
//                 <CardTitle tag="h6" className="cardt text-center">Reprint Data</CardTitle>
//                 {reprintData.Data.Reprintlist.length > 0 ? (
//                   <div id="printable-receipt" ref={receiptRef} className="receipt">
//                     <div className="receipt-header">
//                       <h4 className="receipt-title"><strong>Sales Receipt</strong></h4>
//                       <img src={mplus} height="80" width="150" className="center-image" alt="Logo" />
//                       <div className="receipt-description">
//                         <p><strong>{reprintData.siteName}</strong></p>
//                         <p>MANAGED BY</p>
//                         <p><strong>M PLUS PARKING</strong></p>
//                       </div>
//                     </div>

//                     <h4 className="receipt-title"><strong>Reprint Report</strong></h4>
//                     <Table>
//                       <tbody>
//                         {reprintData.Data.Reprintlist.map((item, index) => (
//                           <tr key={index}>
//                             <div className="receipt-item">
//                               <p >Vehicle No: <strong >{item.vehno}</strong></p>
//                               <p>Tick No: <strong>{item.receipt}</strong></p>
//                               <p>Intime: <strong>{item.intime}</strong></p>
//                               <p>Outtime: <strong>{item.outtime === '-' ? 'N/A' : item.outtime}</strong></p>
//                               <p>Vehicle Type: <strong>{item.vehtype === '-' ? 'N/A' : item.vehtype}</strong></p>
//                               <p>Amount: <strong>{item.amount === '-' ? 'N/A' : item.amount}</strong></p>
//                               <p>Pass Validity: <strong>{item.passvalidity === '-' ? 'N/A' : item.passvalidity}</strong></p>
//                               <p>Penalty Amount: <strong>{item.penaltyamount === '-' ? 'N/A' : item.penaltyamount}</strong></p>
//                               <p>Penalty Type: <strong>{item.penaltytype === '-' ? 'N/A' : item.penaltytype}</strong></p>
//                             </div>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </Table>
//                     <p className="receipt-footer">
//                       <br />
//                       <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
//                         We are not responsible for any vehicle damage or theft. Vehicles are parked at the
//                         owners risk. This receipt is valid for single-use only.
//                       </span>
//                     </p>
//                   </div>
//                 ) : (
//                   <p>No reprint items found.</p>
//                 )}
//                 <Row>
//                   <Col md={6}>
//                     <Button className="w-100 mt-2" onClick={() => generatePDF(receiptRef)}>
//                       Download PDF
//                     </Button>
//                   </Col>
//                   <Col md={6}>
//                     <Button className="w-100 mt-2" color="primary" onClick={printReceipt}>
//                       Print Receipt
//                     </Button>
//                   </Col>
//                 </Row>
//               </CardBody>

//             </Card>
//           </Col>
//         </Row>
//       )}
//     </Container>
//   );
// };

// export default Details;


import React, { useState, useRef,useEffect } from 'react';
import { Container, Row, Col, Card, CardBody, CardTitle, FormGroup, Label, Input, Button, Table } from 'reactstrap';
import axios from 'axios';
import '../css/tab.css'; // Import your CSS file for custom styling
import mplus from "../../../assets/images/mplus.png";
import '../../../assets/css/successgif.css';
import jsPDF from "jspdf";
import html2canvas from 'html2canvas';


const Details = () => {
  const [search, setSearch] = useState('');
  const [reprintData, setReprintData] = useState(null);
  const receiptRef = useRef(null);

  const [logoSrc, setLogoSrc] = useState(null); // For dynamic logo
const [companyName, setCompanyName] = useState(""); 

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

  const handleShowReports = async () => {
    try {
      const imei = sessionStorage.getItem('IMEI');
      const emailID = sessionStorage.getItem('Email');
      const password = sessionStorage.getItem('Password');
      const token = sessionStorage.getItem('Token');
      const userName = sessionStorage.getItem('UserName'); // Adjust this if the username is fetched differently.

      if (!imei || !emailID || !password || !token) {
        console.error('Required session parameters are missing');
        return;
      }

      // const url = `/newapi/AppServerCall/getRequests`;
      const url = `/newapi/AppServerCall/getRequestsUnion`;
      const data = {
        imei,
        emailID,
        password,
        token,
        userName,
        search,
        type: 2, // Assuming type 1 is for reprint requests.
      };

      const response = await axios.post(url, data);

      console.log('Reprint data:', response.data);
      if (response.data.ShResult === 100 && response.data.Data?.list?.length > 0) {
        // Filter the list if search input is provided
        const filteredList = response.data.Data.list.filter((item) =>
          item.vehno.toLowerCase().includes(search.toLowerCase())
        );

        setReprintData({ ...response.data, Data: { ...response.data.Data, Reprintlist: filteredList } });
      } else {
        setReprintData({ ...response.data, Data: { Reprintlist: [] } });
      }
    } catch (error) {
      console.error('Error fetching reprint data:', error);
    }
  };

  const generatePDF = (receiptRef) => {
    const receiptElement = receiptRef.current;

    // Add padding/margin to the receipt element
    const originalStyle = receiptElement.style.cssText;
    receiptElement.style.padding = '10px';
    receiptElement.style.margin = '10px';
    receiptElement.style.boxSizing = 'border-box';

    html2canvas(receiptElement, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF();
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('Details Report.pdf');

      // Reset the style after generating the PDF
      receiptElement.style.cssText = originalStyle;
    });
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
            .receipt-item p {
              font-size: 12px;
              margin: 1px 0;
              line-height: 1.1;
              white-space: nowrap;
              position: relative;
            }
            .receipt-item p:last-of-type {
              padding-bottom: 10px;
              border-bottom: 1px solid #000;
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
    printWindow.onafterprint = () => {
      setTimeout(() => {
        printWindow.close();
      }, 1000);
    };
  };
  return (
    <Container>
      <Row className="justify-content-center">
        <Col md="8">
          <Card className="formcard">
            <CardBody>
              <CardTitle tag="h6" className="cardt text-center">Details</CardTitle>
              <FormGroup>
                <Label style={{ fontSize: '18px' }} for="search">Search by Vehicle Number</Label>
                <Input
                  type="text"
                  id="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Enter vehicle number"
                />
              </FormGroup>
              <Button className="mybutton" color="info" block onClick={handleShowReports}>Show Reports</Button>
            </CardBody>
          </Card>
        </Col>
      </Row>

      {reprintData && reprintData.ShResult === 100 && (
        <Row className="justify-content-center mt-4">
          <Col md="8">
            <Card>
              <CardBody>
             
                {reprintData.Data.Reprintlist.length > 0 ? (
                  <div id="printable-receipt" ref={receiptRef} className="receipt">
                    <div className="receipt-header">
                      <h4 className="receipt-title"><strong>Sales Receipt</strong></h4>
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
              <p style={{margin:'3px'}}>
              <strong>{sessionStorage.getItem('SiteName')}</strong>
              </p>
              <p style={{margin:'3px'}}>MANAGED BY</p>
              <p>
              <strong>{companyName}</strong>
              </p>
            </div>
                    </div>

                    <h4 className="receipt-title"><strong>Search Report</strong></h4>
                    <Table>
                      <tbody>
                        {reprintData.Data.Reprintlist.map((item, index) => (
                          <tr key={index}>
                            <td>
                              <div className="receipt-item">
                                <p>Vehicle No: <strong>{item.vehno}</strong></p>
                                <p>Tick No: <strong>{item.receipt}</strong></p>
                                <p>Intime: <strong>{item.intime}</strong></p>
                                <p>Outtime: <strong>{item.outtime === '-' ? 'N/A' : item.outtime}</strong></p>
                                <p>Vehicle Type: <strong>{item.vehtype === '-' ? 'N/A' : item.vehtype}</strong></p>
                                <p>Amount: <strong>{item.amount === '-' ? 'N/A' : item.amount}</strong></p>
                                 <p>Payment mode: <strong>{item.paymentmode === '-' ? 'N/A' : item.paymentmode}</strong></p>
                                
                                <p>Pass Validity: <strong>{item.passvalidity === '-' ? 'N/A' : item.passvalidity}</strong></p>
                                <p>Penalty Amount: <strong>{item.penaltyamount === '-' ? 'N/A' : item.penaltyamount}</strong></p>
                                <p>Penalty Type: <strong>{item.penaltytype === '-' ? 'N/A' : item.penaltytype}</strong></p>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                    <p className="receipt-footer">
                      <br />
                      <span style={{ fontSize: "10px", fontFamily: 'Arial' }}>
                        We are not responsible for any vehicle damage or theft. Vehicles are parked at the
                        owners risk. This receipt is valid for single-use only.
                      </span>
                    </p>
                  </div>
                ) : (
                  <p>No reprint items found.</p>
                )}
                <Row>
                  <Col md={6}>
                    <Button className="w-100 mt-2" onClick={() => generatePDF(receiptRef)}>
                      Download PDF
                    </Button>
                  </Col>
                  <Col md={6}>
                    <Button className="w-100 mt-2" color="primary" onClick={() => printReceipt(receiptRef)}>
                      Print Receipt
                    </Button>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Details;







// import React, { useState, useRef, useEffect } from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   CardTitle,
//   FormGroup,
//   Label,
//   Input,
//   Button,
//   Table
// } from "reactstrap";
// import axios from "axios";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";
// import "../css/tab.css"; // Import your CSS file for custom styling
// import mplus from "../../../assets/images/mplus.png";
// import "../../../assets/css/successgif.css";

// const Details = () => {
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");
//   const [reportData, setReportData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [userName, setUserName] = useState("");
//   const receiptRef = useRef(null);
//   const [filteredData, setFilteredData] = useState([]);
//   useEffect(() => {
//     const storedUserName = sessionStorage.getItem("UserName");
//     if (storedUserName) {
//       setUserName(storedUserName);
//     }
//   }, []);

//   const handleShowReport = async () => {
//     try {
//       setLoading(true);
//       setErrorMessage("");
//       const imei = sessionStorage.getItem("IMEI");
//       const emailID = sessionStorage.getItem("Email");
//       const password = sessionStorage.getItem("Password");
//       const token = sessionStorage.getItem("Token");

//       if (!imei || !emailID || !password || !token || !userName) {
//         console.error("Required session parameters are missing");
//         setErrorMessage("Required session parameters are missing.");
//         return;
//       }

//       const today = new Date().toISOString().split("T")[0];
//       const url = `/newapi/AppServerCall/getRequests`;
//       const data = {
//         imei,
//         emailID,
//         password,
//         token,
//         userName,
//         search: today,
//         type: 1,
//       };

//       const response = await axios.post(url, data);

//       if (response.data && response.data.Data && Array.isArray(response.data.Data.list)) {
//         setReportData(response.data.Data.list);
//         setFilteredData(response.data.Data.list); // Initially display all data
//       } else {
//         console.error("Unexpected data format:", response.data);
//         setReportData([]);
//         setFilteredData([]);
//       }
//     } catch (error) {
//       console.error("Error fetching user and site wise sales data:", error.response?.data || error.message);
//       setErrorMessage("Error fetching user and site wise sales data. Please try again later.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleShowReportDatewise = async () => {
//     try {
//       const imei = sessionStorage.getItem("IMEI");
//       const emailID = sessionStorage.getItem("Email");
//       const password = sessionStorage.getItem("Password");
//       const token = sessionStorage.getItem("Token");

//       if (!imei || !emailID || !password || !token) {
//         console.error('Required session parameters are missing');
//         return;
//       }

//       const url = `/newapi/AppServerCall/getRequests`;
//       const data = {
//         imei,
//         emailID,
//         password,
//         token,
//         search: `${fromDate},${toDate}`,
//         type: 0
//       };

//       const response = await axios.post(url, data);
    

//       if (response.data && response.data.Data && Array.isArray(response.data.Data.list)) {
//         const list = response.data.Data.list;
//         const start = new Date(fromDate);
//         const end = new Date(toDate);

//         // Set end time to the end of the day
//         end.setHours(23, 59, 59, 999);

//         // Filter the data based on the selected date range
//         let filteredData = list.filter(item => {
//           const itemDate = new Date(item.intime);
//           return itemDate >= start && itemDate <= end;
//         });

//         setFilteredData(filteredData);
//       } else {
//         console.error('Unexpected data format:', response.data);
//         setFilteredData([]);
//       }
//     } catch (error) {
//       console.error('Error fetching sales data:', error);
//     }
//   };


//   const printReceipt = () => {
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
//             .receipt-item p {
//               font-size: 12px;
//               margin: 1px 0;
//               line-height: 1.1;
//               white-space: nowrap;
//               position: relative;
//             }
//             .receipt-item p:last-of-type {
//               padding-bottom: 10px;
//               border-bottom: 1px solid #000;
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
//     printWindow.onafterprint = () => {
//       setModal(false);
//       setTimeout(() => {
//         setDuplicateModal(true);
//       }, 1000);
//       // Close the window after printing
//       printWindow.close();
//     };
//   };


//   const generatePDF = (receiptRef) => {
//     const receiptElement = receiptRef.current;

//     // Add padding/margin to the receipt element
//     const originalStyle = receiptElement.style.cssText;
//     receiptElement.style.padding = '10px';
//     receiptElement.style.margin = '10px';
//     receiptElement.style.boxSizing = 'border-box';

//     html2canvas(receiptElement, { scale: 2 }).then((canvas) => {
//       const imgData = canvas.toDataURL('image/png');
//       const pdf = new jsPDF();
//       const imgWidth = 210;
//       const pageHeight = 295;
//       const imgHeight = (canvas.height * imgWidth) / canvas.width;
//       let heightLeft = imgHeight;

//       let position = 0;

//       pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
//       heightLeft -= pageHeight;

//       while (heightLeft >= 0) {
//         position = heightLeft - imgHeight;
//         pdf.addPage();
//         pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
//         heightLeft -= pageHeight;
//       }

//       pdf.save('Details Report.pdf');

//       // Reset the style after generating the PDF
//       receiptElement.style.cssText = originalStyle;
//     });
//   };


//   const calculateTotalAmount = () => {
//     return filteredData.reduce((total, item) => {
//       const amount = parseFloat(item.amount) || 0;
//       return total + amount;
//     }, 0).toFixed(2); // Returns total amount rounded to 2 decimal places
//   };

//   const [logoSrc, setLogoSrc] = useState(null); // For dynamic logo
//   const [companyName, setCompanyName] = useState(""); 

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
//           setCompanyName(company.CompanyName); 
//         }
//       } catch (error) {
//         console.error('Error fetching company logo:', error);
//       }
//     };

//     fetchLogoData();
//   }, []);
//   return (
//     <Container>
//       <Row className="justify-content-center">
//         <Col md="8">
//           <Card className='formcard'>
//             <CardBody>
//               <CardTitle tag="h6" className="cardt text-center">Details</CardTitle>
//               <div className="receipt-description">
//                 <Row>
//                   <Col md="6">
//                     <FormGroup>
//                       <Label for="fromDate" style={{ fontSize: '13px' }}>From Date:</Label>
//                       <Input
//                         type="date"
//                         id="fromDate"
//                         value={fromDate}
//                         onChange={(e) => setFromDate(e.target.value)}
//                       />
//                     </FormGroup>
//                   </Col>
//                   <Col md="6">
//                     <FormGroup>
//                       <Label for="toDate" style={{ fontSize: '13px' }}>To Date:</Label>
//                       <Input
//                         type="date"
//                         id="toDate"
//                         value={toDate}
//                         onChange={(e) => setToDate(e.target.value)}
//                       />
//                     </FormGroup>
//                   </Col>
//                 </Row>
//                 <p>
//                   <strong>
//                     Selected Period: {fromDate ? fromDate : 'Start Date'} to {toDate ? toDate : 'End Date'}
//                   </strong>
//                 </p>
//               </div>
//               <Button className='mybutton' color="info" block onClick={handleShowReport}>Show Reports</Button>
//               <Button className='mybutton mt-2' color="info" block onClick={handleShowReportDatewise}>Show Datewise Report</Button>
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>

//       {reportData.length > 0 && (
//         <Row className="justify-content-center mt-4">
//           <Col md="8">
//             <Card>
//               <CardBody>
            
//                   <div id="printable-receipt" ref={receiptRef} className="receipt">
//                     <div className="receipt-header">
//                       <h4 className="receipt-title"><strong>Details Receipt</strong></h4>
//                       {/* <img src={mplus} height="80" width="150" className="center-image" alt="Logo" /> */}
//                       {logoSrc ? (
//                 <img
//                   src={logoSrc}
//                   alt="Company Logo"
//                  height="70" width="90" className="center-image" 
//                 />
//               ) : (
//                 <div>Loading logo...</div>
//               )}
//             <div className="receipt-description">
//               <p style={{margin:'3px'}}>
//               <strong>{sessionStorage.getItem('SiteName')}</strong>
//               </p>
//               <p style={{margin:'3px'}}>MANAGED BY</p>
//               <p>
//               <strong>{companyName}</strong>
//               </p>
//             </div>
//                     </div>

//                     <h4 className="receipt-title" style={{ color: "black" }}><strong>Details Report</strong></h4>
//                   <div className="receipt-description">
//                       <p>
//                         <strong>
//                           Date and Time: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
//                         </strong>
//                       </p>
//                     </div>
                  
              
//                 <div >
//                   <Table >
//                     <thead>
//                       <tr>
//                         <th style={{ fontSize: '13px' }}>Vehicle No</th>
//                         <th style={{ fontSize: '13px' }}>Vehicle Type</th>
//                         <th style={{ fontSize: '13px' }}>Amount</th>
//                         <th style={{ fontSize: '13px' }}>Payment Type</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {filteredData.map((item, index) => (
//                         <tr key={index}>
//                           <td style={{ fontSize: '12px' }}>{item.vehno}</td>
//                           <td style={{ fontSize: '12px' }}>{item.vehtype === '-' ? 'N/A' : item.vehtype}</td>
//                           <td style={{ fontSize: '12px' }}> {item.amount === '-' ? 'N/A' : item.amount}</td>
//                           <td style={{ fontSize: '12px' }}>{item.penaltytype === '-' ? 'N/A' : item.penaltytype}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                     <br></br>
//                     <tr>
//                       <td colSpan="2" className="text-left" style={{ fontSize: '13px', textAlign: 'left' }}>
//                         <strong>Total:</strong>
//                       </td>
//                       <td style={{ fontSize: '13px', textAlign: 'left' }} className="text-left">
//                         <strong>{calculateTotalAmount()}</strong>
//                       </td>
//                     </tr>
//                   </Table>


//                 </div>

//                 {/* Footer Section */}
//                 <p className="receipt-footer" style={{ textAlign: 'center', marginTop: '20px', fontSize: '10px', fontFamily: 'Arial' }}>
//                   We are not responsible for any vehicle damage or theft. Vehicles are parked at the owner’s risk. This receipt is valid for single-use only.
//                 </p>
//                 </div>

//                 <div>
//                   <Row >
//                     <Col md={6}>
//                       <Button className="w-100 mt-2" onClick={() => generatePDF(receiptRef)}>
//                         Download PDF
//                       </Button>
//                     </Col>
//                     <Col md={6}>
//                       <Button className="w-100 mt-2" color="primary" onClick={printReceipt}>
//                         Print Receipt
//                       </Button>
//                     </Col>
//                   </Row>
//                 </div>
//               </CardBody>
//             </Card>
//           </Col>
//         </Row>
//       )}
//     </Container>

//   );
// };

// export default Details;
