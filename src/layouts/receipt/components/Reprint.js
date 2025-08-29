import React, { useState, useRef, useEffect } from 'react';
import { Container, Row, Col, Card, CardBody, CardTitle, FormGroup, Label, Input, Button, Table } from 'reactstrap';
import axios from 'axios';
import '../css/tab.css';
import mplus from "../../../assets/images/mplus.png";
import '../../../assets/css/successgif.css';
import jsPDF from "jspdf";
import html2canvas from 'html2canvas';
import html2pdf from 'html2pdf.js';

const Reprint = () => {
  const [search, setSearch] = useState('');
  const [reprintData, setReprintData] = useState(null);
  const [apiResponse, setApiResponse] = useState(null); // To store full API response
  const receiptRef = useRef(null);

  const [logoSrc, setLogoSrc] = useState(null);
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
          setLogoSrc(url);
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

      if (!imei || !emailID || !password || !token) {
        console.error('Required session parameters are missing');
        return;
      }

      const url = `/newapi/AppServerCall/getReprintSearchUnion`;
      const data = {
        imei,
        emailID,
        password,
        token,
        search
      };

      console.log('Sending request with data:', data);
      const response = await axios.post(url, data);
      
      console.log('Full API response:', response); 
      console.log('Response data:', response.data);
      
      if (response.data && response.data.Data && Array.isArray(response.data.Data.detailslist)) {
        console.log('Details list:', response.data.Data.detailslist);
        setApiResponse(response.data); // Store full response
        setReprintData(response.data.Data.detailslist); // Store just the details list
      } else {
        console.error('Unexpected data format:', response.data);
        setApiResponse(null);
        setReprintData([]);
      }

    } catch (error) {
      console.error('Error fetching reprint data:', error);
      if (error.response) {
        console.error('Error response data:', error.response.data);
        console.error('Error status:', error.response.status);
      }
      setApiResponse(null);
      setReprintData(null);
    }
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
      printWindow.close();
    };
  };

 const generatePDF = (receiptRef) => {
   const buttons = document.querySelectorAll('.hide-during-pdf');
   buttons.forEach(btn => btn.style.display = 'none');
 
   const element = receiptRef.current;
 
   const opt = {
     margin: [10, 10], // top-bottom, left-right
     filename: 'Date_Range_Report.pdf',
     image: { type: 'jpeg', quality: 0.98 },
     html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
     jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
     pagebreak: { mode: ['avoid-all', 'css', 'legacy'] } // Rows cut hone se bachata hai
   };
 
   html2pdf().set(opt).from(element).save().then(() => {
     buttons.forEach(btn => btn.style.display = 'block');
   });
 };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md="8">
          <Card className='formcard'>
            <CardBody>
              <CardTitle tag="h6" className="cardt text-center">Details</CardTitle>
              <FormGroup>
                <Label style={{ fontSize: '18px' }} for="search">Search</Label>
                <Input
                  type="text"
                  id="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Enter search parameter"
                />
              </FormGroup>
              <Button className='mybutton' color="info" block onClick={handleShowReports}>Show Reports</Button>
            </CardBody>
          </Card>
        </Col>
      </Row>

      {apiResponse && apiResponse.ShResult === 100 && reprintData && (
        <Row className="justify-content-center mt-4">
          <Col md="8">
            <Card>
              <CardBody>
                <CardTitle tag="h6" className="cardt text-center">Reprint Data</CardTitle>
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

                  <h4 className="receipt-title"><strong>Reprint Report</strong></h4>
                  
                  <Table>
                    <tbody>
                      {reprintData.map((item, index) => (
                        <tr key={index}>
                          <td>
                            <div className="receipt-item">
                              <p>Vehicle No: <strong>{item.VehicleNo}</strong></p>
                              <p>Tick No: <strong>{item.SerialNumber}</strong></p>
                              <p>Intime: <strong>{item.ParkingInTime}</strong></p>
                              <p>Outtime: <strong>{item.ParkingOutTime === '-' ? 'N/A' : item.ParkingOutTime}</strong></p>
                              <p>Vehicle Type: <strong>{item.VehicleType || 'N/A'}</strong></p>
                              <p>Amount: <strong>{item.Amount || 'N/A'}</strong></p>
                              <p>Charges Type: <strong>{item.ChargesType || 'N/A'}</strong></p>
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
                
                <Row>
                  <Col md={6}>
                    <Button className="w-100 mt-2" onClick={() => generatePDF(receiptRef)}>
                      Download PDF
                    </Button>
                  </Col>
                  <Col md={6}>
                    <Button className="w-100 mt-2" color="primary" onClick={printReceipt}>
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

export default Reprint;