import React, { useState, useRef, useEffect } from 'react';
import { Container, Row, Col, Card, CardBody, CardTitle, Button, Table } from 'reactstrap';
import axios from 'axios';
import jsPDF from "jspdf";
import html2canvas from 'html2canvas';

const PenaltyReport = () => {
  const [penaltyData, setPenaltyData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const receiptRef = useRef(null);
  const [logoSrc, setLogoSrc] = useState(null);
  const [companyName, setCompanyName] = useState("");
  
  useEffect(() => {
    const fetchLogoData = async () => {
      try {
        const response = await axios.post('/newapi/AppServerCall/CompanyLogoDetails');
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
  
  const handleShowReport = async () => {
    try {
      setIsLoading(true);
      
      const imei = sessionStorage.getItem('IMEI') || '14534232343';
      const emailID = sessionStorage.getItem('Email') || 'ratnapprabbhain1@gmail.com';
      const password = sessionStorage.getItem('Password') || 'RWJBSGSB';
      const token = sessionStorage.getItem('Token') || 'E7FE7EB018CA60C8B5B9B0E5008E3AE0D6CC0E6F';
      const siteId = sessionStorage.getItem('SiteId') || '3';

      const apiUrl = `/newapi/AppServerCall/GetSiteWisePeanaltyReport`;
      const params = new URLSearchParams({
        imei,
        emailID,
        password,
        token,
        SiteID: siteId,
        VehicleNumber: '',
        PenaltyType: '',
        InTime: ''
      });

      const response = await axios.post(`${apiUrl}?${params.toString()}`);
      
      if (response.data && response.data.Data && response.data.Data.PenaltyListDetails) {
        setPenaltyData(response.data.Data.PenaltyListDetails);
      } else {
        console.error('Unexpected API response:', response.data);
        alert('No penalty data received from the server');
      }
    } catch (error) {
      console.error('Error fetching penalty data:', error);
      alert('Error fetching penalty data. Please try again.');
    } finally {
      setIsLoading(false);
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
  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className='formcard'>
            <CardBody>
              <CardTitle tag="h6" className="cardt text-center">Penalty Report</CardTitle>
              <Button 
             color="info"
                className='mybutton' 
                block 
                onClick={handleShowReport}
                disabled={isLoading}
              >
                {isLoading ? 'Loading...' : 'Show Report'}
              </Button>
            </CardBody>
          </Card>
        </Col>
      </Row>

      {penaltyData.length > 0 && (
         <Row className="justify-content-center mt-4">
         <Col md="8">
            <Card>
              <CardBody>
              <div id="printable-receipt" ref={receiptRef} className="receipt">
  {logoSrc ? (
    <img src={logoSrc} alt="Company Logo" height="70" width="90" className="center-image" />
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
  <div>

    </div>     
    <h4 className="receipt-title" style={{ color: "black" }}>
                        <strong>Panelty  Report</strong>
                      </h4>            
    <div className="receipt-description">
                        <p>
                          <strong>
                            Date and Time: {new Date().toLocaleDateString()}{" "}
                            {new Date().toLocaleTimeString()}
                          </strong>
                        </p>
                      </div>
  <Table style={{ tableLayout: 'fixed', width: '100%' }} responsive>
  <thead>
    <tr style={{ borderBottom: '1px solid black' }}>
      <th style={{ fontSize: '13px', width: '25%' }}>Vehicle No</th>
      <th style={{ fontSize: '13px', width: '25%' }}>Penalty Type</th>
      <th style={{ fontSize: '13px', width: '25%' }}>Amount</th>
      <th style={{ fontSize: '13px', width: '25%' }}>Date / Time</th>
    </tr>
  </thead>
  <tbody>
    {Object.entries(
      penaltyData.reduce((acc, item) => {
        if (!acc[item.penaltyType]) acc[item.penaltyType] = [];
        acc[item.penaltyType].push(item);
        return acc;
      }, {})
    ).map(([chargeType, items], index, array) => (
      <React.Fragment key={index}>
        {items.map((item, idx) => (
          <tr key={idx}>
            <td style={{ fontSize: '12px', wordBreak: 'break-word' }}>{item.vehno}</td>
            <td style={{ fontSize: '12px', wordBreak: 'break-word', whiteSpace: 'normal' }}>{item.penaltyType}</td>
            <td style={{ fontSize: '12px' }}>₹{item.amount}</td>
            <td style={{ fontSize: '12px', whiteSpace: 'pre-line' }}>
              {item.inTime?.split(' ')[0]}<br />{item.inTime?.split(' ')[1]}
            </td>
          </tr>
        ))}
        {index === array.length - 1 && (
          <tr>
            {/* Total label aligned to Amount column */}
            <td style={{ borderTop: '2px solid black' }}></td>
            <td style={{ fontWeight: 'bold', fontSize: '12px', borderTop: '2px solid black', textAlign: 'right' }}>
              Total
            </td>
            <td
              style={{
                fontWeight: 'bold',
                fontSize: '12px',
                borderTop: '2px solid black',
                textAlign: 'left'
              }}
            >
              ₹{penaltyData.reduce((sum, item) => sum + parseInt(item.amount || 0), 0)}
            </td>
            <td
              style={{
                fontWeight: 'bold',
                fontSize: '12px',
                borderTop: '2px solid black',
                textAlign: 'center'
              }}
            >
              {penaltyData.length} records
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
                    <Button className="w-100 mt-2" onClick={generatePDF}>
                      Download PDF
                    </Button>
                  </Col>
                  <Col md={6}>
                    <Button 
                      className="w-100 mt-2" 
                      color="primary"
                      onClick={printReceipt}
                    >
                      Print Report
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

export default PenaltyReport;