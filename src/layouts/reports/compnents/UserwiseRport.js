

import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Card, CardBody, CardTitle, Button, Table ,FormGroup, Label, Input,} from 'reactstrap';
import axios from 'axios';
import '../css/userwise.css';
import '../css/tab.css'; // Import your CSS file for custom styling
import mplus from "../../../assets/images/mplus.png";
import '../../../assets/css/successgif.css';
import jsPDF from "jspdf";
import html2canvas from 'html2canvas';

const UserWiseReport = () => {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [userName, setUserName] = useState(''); // State for storing userName
const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const receiptRef = useRef(null);
  const [totalAmount, setTotalAmount] = useState(0);
  const[totalPenalty, setTotalPenalty] =useState(0);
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

  useEffect(() => {
    // Retrieve userName from sessionStorage on component mount
    const storedUserName = sessionStorage.getItem('UserName');
    if (storedUserName) {
      setUserName(storedUserName);
    }
  }, []);

const handleShowReport = async () => {
  try {
    setLoading(true);
    setErrorMessage('');

    const imei = sessionStorage.getItem('IMEI');
    const emailID = sessionStorage.getItem('Email');
    const password = sessionStorage.getItem('Password');
    const token = sessionStorage.getItem('Token');
    const siteId = sessionStorage.getItem('SiteId');
    const deviceId = sessionStorage.getItem('DeviceId');
    const userId = sessionStorage.getItem('IdCustomer');

    if (!startDate) {
      setErrorMessage("Please select date.");
      return;
    }

    const url = `/newapi/AppServerCall/getUserDetailReportUnionDateRange`;

    const requestData = {
      imei,
      emailID,
      password,
      token,
      siteId,
      userId,
      startdate: startDate.replace(/-/g, '/'),
      enddate: startDate.replace(/-/g, '/'),
      // enddate: endDate.replace(/-/g, '/'),
    };

    const response = await axios.post(url, requestData);

    if (response.data?.Data?.list && Array.isArray(response.data.Data.list)) {
      const list = response.data.Data.list;
      setReportData(list);

      // Optional: Summary calculations
      const totalAmount = list.reduce((acc, item) => acc + parseFloat(item.amount || 0), 0);
      const totalPenalty = list.reduce((acc, item) => acc + parseFloat(item.penaltyamount || 0), 0);

      console.log("Total Amount:", totalAmount);
      console.log("Total Penalty:", totalPenalty);

      setTotalAmount(totalAmount);
      setTotalPenalty(totalPenalty);
    } else {
      console.error("Invalid response format:", response.data);
      setReportData([]);
      setErrorMessage("No data found or unexpected format.");
    }
  } catch (error) {
    console.error("Error fetching report:", error);
    setErrorMessage("Failed to fetch data. Please try again.");
  } finally {
    setLoading(false);
  }
};

const fetchDataWithRetry = async (retries = 3, delay = 1000) => {
  try {
    await handleShowReport();
  } catch (error) {
    if (retries > 0) {
      console.log(`Retrying... Attempts left: ${retries}`);
      setTimeout(() => fetchDataWithRetry(retries - 1, delay), delay);
    } else {
      console.error('Max retries reached. Unable to fetch data.');
      setErrorMessage('Unable to fetch data after multiple attempts.');
    }
  }
};
const fetchDataWithExponentialBackoff = async (retries = 3, delay = 1000) => {
  try {
    await handleShowReport();
  } catch (error) {
    if (retries > 0) {
      console.log(`Retrying... Attempts left: ${retries}`);
      setTimeout(() => fetchDataWithExponentialBackoff(retries - 1, delay * 2), delay);
    } else {
      console.error('Max retries reached. Unable to fetch data.');
      setErrorMessage('Unable to fetch data after multiple attempts.');
    }
  }
};


  const calculateTotalAmount = () => {
  return reportData.reduce((total, item) => {
    const amount = parseFloat(item.amount);
    if (!isNaN(amount) && amount >= 0) {
      return total + amount;
    }
    return total;
  }, 0).toFixed(2);
};


const printReceipt = () => {
  const printWindow = window.open("", "", "width=800,height=600");
  printWindow.document.open();
  printWindow.document.write(`
    <html>
      <head>
        <title>Print Receipt</title>
        <style>
        body {
          margin: 0;
          padding: 0;
          width: 80mm; /* Adjust as needed */
          font-family: Arial, sans-serif;
        }
      
        .receipt {
          width: 100%;
          margin: 0 auto;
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
          margin: 10px 0 1px 0;
        }
      
        .receipt-description p {
          font-size: 12px;
          margin: 5px 0 1px 0;
          line-height: 1.1;
          color: #555;
        }
      
        .receipt-title {
          font-size: 14px;
          margin: 10px 0;
          text-align: center;
        }
      
        .receipt-footer {
          font-size: 8px;
          line-height: 1.2;
          color: #555;
          margin-top: 10px;
        }
      
        table {
          width: 100%;
          border-collapse: collapse;
          table-layout: fixed;
          margin-top: 10px;
        }
      
        th, td {
          font-size: 12px;
          padding: 4px 2px;
          word-break: break-word;
          text-align: center;
          border: none; /* Removes all lines */
        }
      
        th:nth-child(1),
        td:nth-child(1) {
          width: 28%;
        }
      
        th:nth-child(2),
        td:nth-child(2) {
          width: 22%;
        }
      
        th:nth-child(3),
        td:nth-child(3) {
          width: 22%;
        }
      
        th:nth-child(4),
        td:nth-child(4) {
          width: 28%;
        }
      
        @media print {
          @page {
            size: 80mm auto;
            margin: 0;
          }
          body {
            margin: 0;
            padding: 0;
          }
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


  const generatePDF = (receiptRef) => {
    const receiptElement = receiptRef.current;

    // Add padding/margin to the receipt element
    const originalStyle = receiptElement.style.cssText;
    receiptElement.style.padding = '10px';
    receiptElement.style.margin = '10px';
    receiptElement.style.boxSizing = 'border-box';

    html2canvas(receiptElement, { scale: 1.5 }).then((canvas) => {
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

      pdf.save('User wise sales data Report.pdf');

      // Reset the style after generating the PDF
      receiptElement.style.cssText = originalStyle;
    });
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className='formcard'>
            <CardBody>
              <CardTitle tag="h6" className="cardt text-center">User Detail Report</CardTitle>
              <Row>
                <Col md={12}>
                  <FormGroup>
                    <Label style={{ fontSize: '18px' }} for="startDate">Select Date</Label>
                    <Input
                      type="date"
                      name="startDate"
                      id="startDate"
                      value={startDate}
                      onChange={e => setStartDate(e.target.value)}
                    />
                  </FormGroup>
                </Col>
                {/* <Col md={6}>
                  <FormGroup>
                    <Label style={{ fontSize: '18px' }} for="endDate">End Date</Label>
                    <Input
                      type="date"
                      name="endDate"
                      id="endDate"
                      value={endDate}
                      onChange={e => setEndDate(e.target.value)}
                    />
                  </FormGroup>
                </Col> */}
              </Row>
              <Button className='mybutton' color="info" block onClick={handleShowReport}>  Show Report</Button>

            </CardBody>
          </Card>
        </Col>
      </Row>

      {errorMessage && (
        <Row className="justify-content-center mt-4">
          <Col md="8">
            <Card>
              <CardBody>
                <CardTitle tag="h6" className="cardt text-center text-danger">{errorMessage}</CardTitle>
              </CardBody>
            </Card>
          </Col>
        </Row>
      )}

      {reportData.length > 0 && (
        <Row className="justify-content-center mt-4">
          <Col md="8">
            <Card>
              <CardBody>

                <div id="printable-receipt" ref={receiptRef} className="receipt">
                  <div className="receipt-header">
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

                  <h4 className="receipt-title" style={{ color: "black" }}><strong> User Details Report</strong></h4>
                  <div className="receipt-description">
                    <p>
                      <strong>
                        Date and Time: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
                      </strong>
                    </p>
                  </div>

                  <Table responsive>
               <thead>
  <tr>
    <th style={{ fontSize: '13px' }}>VEH</th>
    <th style={{ fontSize: '13px' }}>VEH Type</th>
    <th style={{ fontSize: '13px' }}>Amount</th>
    <th style={{ fontSize: '13px' }}>Payment Type</th>
    {/* <th style={{ fontSize: '13px' }}>Pass Holder Name</th>
    <th style={{ fontSize: '13px' }}>Pass Type</th>
    <th style={{ fontSize: '13px' }}>Penalty Amount</th>
    <th style={{ fontSize: '13px' }}>Penalty Type</th>
    <th style={{ fontSize: '13px' }}>Penalty Time</th>
    <th style={{ fontSize: '13px' }}>Intime</th>
    <th style={{ fontSize: '13px' }}>Outtime</th>
    <th style={{ fontSize: '13px' }}>Operator Name</th>
    <th style={{ fontSize: '13px' }}>Status</th>
    <th style={{ fontSize: '13px' }}>Receipt</th>
    <th style={{ fontSize: '13px' }}>Site Name</th>
    <th style={{ fontSize: '13px' }}>Site Type</th>
    <th style={{ fontSize: '13px' }}>Username</th> */}
  </tr>
</thead>
<tbody>
  {reportData.map((item, index) => (
    <tr key={index}>
      <td style={{ fontSize: '12px' }}>{item.vehno}</td>
      <td style={{ fontSize: '12px' }}>{item.vehtype}</td>
      <td style={{ fontSize: '12px' }}>
        {item.amount === '-' ? 'N/A' : item.amount}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.paymentmode === '-' ? 'N/A' : item.paymentmode}
      </td>
      {/* <td style={{ fontSize: '12px' }}>
        {item.passholdername === '-' ? 'N/A' : item.passholdername}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.passtype === '-' ? 'N/A' : item.passtype}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.penaltyamount === '-' ? 'N/A' : item.penaltyamount}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.penaltytype === '-' ? 'N/A' : item.penaltytype}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.penaltytime === '-' ? 'N/A' : item.penaltytime}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.intime === '-' ? 'N/A' : item.intime}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.outtime === '-' ? 'N/A' : item.outtime}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.operatorname === '-' ? 'N/A' : item.operatorname}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.status === '-' ? 'N/A' : item.status}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.receipt === '-' ? 'N/A' : item.receipt}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.sitename === '-' ? 'N/A' : item.sitename}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.sitetypename === '-' ? 'N/A' : item.sitetypename}
      </td>
      <td style={{ fontSize: '12px' }}>
        {item.username === '-' ? 'N/A' : item.username}
      </td> */}
    </tr>
    
  ))}
   <tr>
                      <td colSpan="2" className="text-left" style={{ fontSize: '13px', textAlign: 'left' }}>
                        <strong>Total:</strong>
                      </td>
                      <td style={{ fontSize: '13px', textAlign: 'left' }} className="text-left">
                        <strong>{calculateTotalAmount()}</strong>
                      </td>
                      <td></td>
                    </tr>
</tbody>


                  </Table>

                  
                  <p className="receipt-footer" style={{ textAlign: 'center', marginTop: '20px', fontSize: '10px', fontFamily: 'Arial' }}>
                    We are not responsible for any vehicle damage or theft. Vehicles are parked at the owner’s risk. This receipt is valid for single-use only.
                  </p>
                </div>
                <Row>
                  <Col md={6}>
                    <Button className="w-100 mt-2" color="secondary" onClick={() => generatePDF(receiptRef)}>Download PDF</Button>


                  </Col>
                  <Col md={6}>
                    <Button className="w-100 mt-2" color="primary" onClick={() => printReceipt()}>Print Receipt</Button>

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

export default UserWiseReport;