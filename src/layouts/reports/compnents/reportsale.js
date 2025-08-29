
import React, { useState, useRef, useEffect } from 'react';
import { Container, Row, Col, Card, CardBody, CardTitle, FormGroup, Label, Input, Button, Table } from 'reactstrap';
import axios from 'axios';
import '../css/tab.css';
import mplus from "../../../assets/images/mplus.png";
import jsPDF from "jspdf";
import html2canvas from 'html2canvas';
const Reportsale = () => {
  const [startDate, setStartDate] = useState('');
  const [salesData, setSalesData] = useState([]);
  const receiptRef = useRef(null);
  // Get today's date in dd-mm-yyyy format
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    const formattedDate = `${dd}-${mm}-${yyyy}`;

  // const handleShowReport = async () => {
  //   try {
  //     const imei = sessionStorage.getItem('IMEI');
  //     const emailID = sessionStorage.getItem('Email');
  //     const password = sessionStorage.getItem('Password');
  //     const token = sessionStorage.getItem('Token');
  //     const siteId = sessionStorage.getItem('SiteId');
  //     const userId = sessionStorage.getItem('IdCustomer');

  //     if (!imei || !emailID || !password || !token) {
  //       console.error('Required session parameters are missing');
  //       return;
  //     }

  //     const url = `/newapi/AppServerCall/getSiteDetailsCountReportReactOnydate`;
  //     const data = {
  //       imei,
  //       emailID,
  //       password,
  //       token,
  //       siteId,
  //       userId,
  //       startdate: startDate,
        
  //     };

  //     const response = await axios.post(url, data);
  //     if (response.data && response.data.Data && response.data.Data.SaleCountlist) {
  //       setSalesData(response.data.Data.SaleCountlist);
  //     } else {
  //       console.error('Unexpected API response:', response.data);
  //     }
  //   } catch (error) {
  //     console.error('Error fetching sales data:', error);
  //   }
  // };

  const handleShowReport = async () => {
  try {
    const imei = sessionStorage.getItem('IMEI');
    const emailID = sessionStorage.getItem('Email');
    const password = sessionStorage.getItem('Password');
    const token = sessionStorage.getItem('Token');
    const siteId = sessionStorage.getItem('SiteId');
    const userId = sessionStorage.getItem('IdCustomer');

    if (!imei || !emailID || !password || !token) {
      console.error('Required session parameters are missing');
      return;
    }

    

    const url = `/newapi/AppServerCall/getSiteDetailsCountReportReactOnydate`;
    const data = {
      imei,
      emailID,
      password,
      token,
      siteId,
      userId,
      startdate: formattedDate, // use today's date here
    };

    const response = await axios.post(url, data);
    if (response.data && response.data.Data && response.data.Data.SaleCountlist) {
      setSalesData(response.data.Data.SaleCountlist);
    } else {
      console.error('Unexpected API response:', response.data);
    }
  } catch (error) {
    console.error('Error fetching sales data:', error);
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

      pdf.save('Date Report.pdf');

      // Reset the style after generating the PDF
      receiptElement.style.cssText = originalStyle;
    });
  };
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

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className='formcard'>
            <CardBody>
              <CardTitle tag="h6" className="cardt text-center">Date Count Report</CardTitle>
              {/* <Row>
                <Col md={12}>
                  <FormGroup>
                    <Label  style={{ fontSize: "15px", fontWeight: 'bold' }} for="startDate">Select Date</Label>
                    <Input
                      type="date"
                      style={{ fontSize: '14px' }}
                      name="startDate"
                      id="startDate"
                      value={startDate}
                      onChange={e => setStartDate(e.target.value)}
                    />
                  </FormGroup>
                </Col>
           
              </Row> */}
              <Button className='mybutton' color="info" block onClick={handleShowReport}>  Show Report</Button>

            </CardBody>
          </Card>
        </Col>
      </Row>
      {salesData.length > 0 && (
        <Row className="justify-content-center mt-4">
          <Col md="8">
            <Card>
              <CardBody>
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
                    <p>
                      <strong>
                        Date and Time: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
                      </strong>
                    </p>
                  </div>

                  <Table>
  <thead>
    <tr style={{ borderBottom: '1px solid black' }}>
      <th style={{ fontSize: '13px' }}>Charge Type</th>
      <th style={{ fontSize: '13px' }}>Parking Type</th>
      <th style={{ fontSize: '13px' }}>Count</th>
      <th style={{ fontSize: '13px' }}>Amount</th>
    </tr>
  </thead>
  <tbody>
    {Object.entries(
      salesData.reduce((acc, item) => {
        // Exclude PaymentMode from the table entirely
        if (item.Chargetype !== "D)PaymentMode" && (item.NoofCount !== 0 || item.Amount !== 0)) {
          if (!acc[item.Chargetype]) acc[item.Chargetype] = [];
          acc[item.Chargetype].push(item);
        }
        return acc;
      }, {})
    ).map(([chargeType, items], index, array) => (
      <React.Fragment key={index}>
        {/* Charge Type Row */}
        {items.length > 0 && (
          <tr>
            <td
              style={{
                fontSize: '12px',
                borderBottom: '1px solid black',
              }}
              rowSpan={items.length + (chargeType === "A)ParkingCharges" ? 2 : 1)} // Add extra row for pass vehicles
            >
              {chargeType}
            </td>
          </tr>
        )}
        
        {/* Regular Parking Type Rows */}
        {items.map((item, idx) => (
          <tr key={idx}>
            <td
              style={{
                fontSize: '12px',
                borderBottom: idx === items.length - 1 && chargeType !== "A)ParkingCharges" ? '1px solid black' : 'none',
              }}
            >
              {item.ParkingType}
            </td>
            <td
              style={{
                fontSize: '12px',
                borderBottom: idx === items.length - 1 && chargeType !== "A)ParkingCharges" ? '1px solid black' : 'none',
              }}
            >
              {item.NoofCount}
            </td>
            <td
              style={{
                fontSize: '12px',
                borderBottom: idx === items.length - 1 && chargeType !== "A)ParkingCharges" ? '1px solid black' : 'none',
              }}
            >
              {item.Amount}
            </td>
          </tr>
        ))}
        
        {/* Additional row for pass vehicles under ParkingCharges */}
        {chargeType === "A)ParkingCharges" && (
          <tr>
            <td
              style={{
                fontSize: '12px',
                borderBottom: '1px solid black',
              }}
            >
              Pass Vehicles
            </td>
            <td
              style={{
                fontSize: '12px',
                borderBottom: '1px solid black',
              }}
            >
              {salesData
                .filter(item => item.Chargetype === "B)PassVehicles")
                .reduce((sum, item) => sum + item.NoofCount, 0)}
            </td>
            <td
              style={{
                fontSize: '12px',
                borderBottom: '1px solid black',
              }}
            >
              {salesData
                .filter(item => item.Chargetype === "B)PassVehicles")
                .reduce((sum, item) => sum + item.Amount, 0)}
            </td>
          </tr>
        )}
        
        {/* Single Total Row for the last group */}
        {index === array.length - 1 && (
          <tr>
            <td
              style={{
                fontSize: '12px',
                fontWeight: 'bold',
                borderTop: '2px solid black',
              }}
              colSpan={2}
            >
              Total
            </td>
            <td
              style={{
                fontSize: '12px',
                fontWeight: 'bold',
                borderTop: '2px solid black',
              }}
            >
              {salesData
                .filter(item => item.Chargetype === "A)ParkingCharges" || item.Chargetype === "B)PassVehicles")
                .reduce((sum, item) => sum + item.NoofCount, 0)}
            </td>
            <td
              style={{
                fontSize: '12px',
                fontWeight: 'bold',
                borderTop: '2px solid black',
              }}
            >
              {salesData
                .filter(item => item.Chargetype !== "D)PaymentMode")
                .reduce((sum, item) => sum + item.Amount, 0)}
            </td>
          </tr>
        )}
      </React.Fragment>
    ))}
  </tbody>
</Table>


                  <p className="receipt-footer">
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

export default Reportsale;
