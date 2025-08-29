

import React, { useState, useRef, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  FormGroup,
  Label,
  Input,
  Button,
  Table,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import axios from "axios";
import "../css/tab.css";
import mplus from "../../../assets/images/mplus.png";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import html2pdf from 'html2pdf.js';


const DateRangeReport = () => {
  const [startDate, setStartDate] = useState("");
  const [showDateInputs, setShowDateInputs] = useState(false);
  const [reportType, setReportType] = useState("sitewise");
  const [endDate, setEndDate] = useState("");
  const [salesData, setSalesData] = useState([]);
  const receiptRef = useRef(null);
  const [showModal, setShowModal] = useState(false);
  const [userData, setUserData] = useState([]);
  const [profileData] = useState({
    firstname: sessionStorage.getItem("UserName"),
  });

  
const handleShowReport = async () => {
  try {
    const imei = sessionStorage.getItem("IMEI");
    const emailID = sessionStorage.getItem("Email");
    const password = sessionStorage.getItem("Password");
    const token = sessionStorage.getItem("Token");
    const siteId = sessionStorage.getItem("SiteId");
    const userId = sessionStorage.getItem("IdCustomer");

    if (!imei || !emailID || !password || !token) {
      console.error("❌ Required session parameters are missing");
      return;
    }

    const commonData = {
      imei,
      emailID,
      password,
      token,
      siteId,
      userId,
      startdate: startDate,
      enddate: endDate,
    };

    const url = `/newapi/AppServerCall/getSiteDetailsCountReportReactN`;
    const response = await axios.post(url, commonData);

    const saleList = response.data?.Data?.SaleCountlist;

    if (!saleList || !Array.isArray(saleList)) {
      console.error("⚠ Unexpected API response:", response.data);
      return;
    }

    setSalesData(saleList);
    console.log("📊 Sitewise data:", response.data.Data);

    // Filter QR-related items
    const qrItems = saleList.filter(item =>
      item.ParkingType?.toLowerCase().includes("qr")
    );

    if (qrItems.length > 0) {
      console.log("🔍 QR Charge Types (Sitewise):");
      qrItems.forEach(item => {
        console.log(`Type: ${item.ParkingType}, Amount: ${item.Amount}`);
      });

      const totalQRAmount = qrItems.reduce((sum, item) => sum + (item.Amount || 0), 0);
      console.log("💰 Total QR Amount (Sitewise):", totalQRAmount);
    }

  } catch (error) {
    console.error("🚨 Error fetching sitewise report:", error);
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
   {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    margin: 0;
    padding: 0;
    width: 80mm; 
    font-family: Arial, sans-serif;
  }

  .receipt {
    width: 100%;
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
    font-size: 8px;
    line-height: 1.2;
    color: #555;
    font-family: Arial;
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
    text-align: left;
    border: none; 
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

  const [logoSrc, setLogoSrc] = useState(null); // For dynamic logo
  const [companyName, setCompanyName] = useState("");

  useEffect(() => {
    const fetchLogoData = async () => {
      try {
        const response = await axios.post("/newapi/AppServerCall/CompanyLogoDetails");
        console.log("Company Logo API response:", response.data);

        if (response.data?.Data?.Companylist) {
          const company = response.data.Data.Companylist[0];
          const binaryData = new Uint8Array(company.BinaryDataForPrint);
          const blob = new Blob([binaryData], { type: "image/png" });
          const url = URL.createObjectURL(blob);
          setLogoSrc(url); // Set the logo URL
          setCompanyName(company.CompanyName);
        }
      } catch (error) {
        console.error("Error fetching company logo:", error);
      }
    };

    fetchLogoData();
  }, []);

  return (
    <Container>
   
      <Row className="justify-content-center">
      <Col md={8}>
        <Card className="formcard">
          <CardBody>
            <CardTitle tag="h6" className="cardt text-center">
              Sitewise Sale (Count) Report
            </CardTitle>

         

{reportType !== '' && (
  <>
    <Row>
      <Col md={6}>
        <FormGroup>
          <Label style={{ fontSize: '18px' }} for="startDate">Start Date</Label>
          <Input
            type="date"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </FormGroup>
      </Col>
      <Col md={6}>
        <FormGroup>
          <Label style={{ fontSize: '18px' }} for="endDate">End Date</Label>
          <Input
            type="date"
            id="endDate"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </FormGroup>
      </Col>
    </Row>
    <Button className="mybutton" color="info" block onClick={handleShowReport}>
      Show Sitewise Report
    </Button>
  </>
)}

          </CardBody>
        </Card>

        {/* Userwise Report Table */}
        {reportType === 'userwise' && userData.length > 0 && (
          <Card className="mt-4">
            
             <CardBody>
              <div id="printable-receipt" ref={receiptRef} className="receipt">
                {logoSrc ? (
                  <img src={logoSrc} alt="Company Logo" height="70" width="90" className="center-image" />
                ) : (
                  <div>Loading logo...</div>
                )}
                <div className="receipt-description">
                  <p style={{ margin: "3px" }}><strong>{sessionStorage.getItem("SiteName")}</strong></p>
                  <p style={{ margin: "3px" }}>MANAGED BY</p>
                  <p><strong>{companyName}</strong></p>
                </div>
                <h4 className="receipt-title">Sales Date: {startDate} to {endDate}</h4>
                <p style={{ margin: "3px" }}><strong>Cashier :- {profileData.firstname}</strong></p>
                <hr />
              
<Table>
  <thead>
    <tr style={{ borderBottom: "1px solid black" }}>
      <th style={{ fontSize: "13px" }}>Parking Type</th>
      <th style={{ fontSize: "13px" }}>Count</th>
      <th style={{ fontSize: "13px" }}>Amount</th>
    </tr>
  </thead>
  <tbody>
    {(() => {
      const group1 = ["A)ParkingCharges", "B)Pass", "C)Penalty"];
      const group2 = ["D)PaymentMode"];

      const groupedData = userData.reduce((acc, item) => {
        if (!acc[item.Chargetype]) acc[item.Chargetype] = [];
        acc[item.Chargetype].push(item);
        return acc;
      }, {});

      let groupATotalAmount = 0;

      const renderGroup = (types, options = {}) => {
        const { isGroupA = false, skipTotalRow = false } = options;

        let rows = [];
        let totalCount = 0;
        let totalAmount = 0;

        types.forEach((type) => {
          if (groupedData[type]) {
            // Special handling for ParkingCharges to separate pass vehicles
            if (type === "A)ParkingCharges") {
              const regularVehicles = groupedData[type].filter(
                item => !item.ParkingType.toLowerCase().includes("pass") && 
                       !item.ParkingType.toLowerCase().includes("monthly") &&
                       !item.ParkingType.toLowerCase().includes("foc")
              );
              
              const passVehicles = groupedData[type].filter(
                item => item.ParkingType.toLowerCase().includes("pass") || 
                       item.ParkingType.toLowerCase().includes("monthly") ||
                       item.ParkingType.toLowerCase().includes("foc")
              );

              // Group regular vehicles
              const regularGroups = regularVehicles.reduce((acc, item) => {
                const key = item.ParkingType;
                if (!acc[key]) {
                  acc[key] = {
                    ParkingType: key,
                    NoofCount: 0,
                    Amount: 0
                  };
                }
                acc[key].NoofCount += item.NoofCount;
                acc[key].Amount += item.Amount;
                return acc;
              }, {});

              // Add regular vehicles to rows
              Object.values(regularGroups).forEach((item, idx) => {
                if (item.NoofCount > 0 || item.Amount > 0) {
                  rows.push(
                    <tr key={`regular-${idx}`}>
                      <td style={{ fontSize: "12px" }}>{item.ParkingType}</td>
                      <td style={{ fontSize: "12px" }}>{item.NoofCount}</td>
                      <td style={{ fontSize: "12px" }}>{item.Amount}</td>
                    </tr>
                  );
                  totalCount += item.NoofCount;
                  totalAmount += item.Amount;
                }
              });

              // Add pass vehicles as-is (no grouping)
              passVehicles.forEach((item, idx) => {
                if (item.NoofCount > 0 || item.Amount > 0) {
                  rows.push(
                    <tr key={`pass-${idx}`}>
                      <td style={{ fontSize: "12px" }}>{item.ParkingType}</td>
                      <td style={{ fontSize: "12px" }}>{item.NoofCount}</td>
                      <td style={{ fontSize: "12px" }}>{item.Amount}</td>
                    </tr>
                  );
                  totalCount += item.NoofCount;
                  totalAmount += item.Amount;
                }
              });
            } 
            // Handle other charge types normally
            else {
              groupedData[type]
                .filter((item) => !(item.NoofCount === 0 && item.Amount === 0))
                .forEach((item, idx) => {
                  rows.push(
                    <tr key={`${type}-${idx}`}>
                      <td style={{ fontSize: "12px" }}>{item.ParkingType}</td>
                      <td style={{ fontSize: "12px" }}>{item.NoofCount}</td>
                      <td style={{ fontSize: "12px" }}>{item.Amount}</td>
                    </tr>
                  );
                  totalCount += item.NoofCount;
                  totalAmount += item.Amount;
                });
            }
          }
        });

        if (isGroupA) {
          groupATotalAmount = totalAmount;
        }

        if (rows.length > 0 && !skipTotalRow) {
          rows.push(
            <tr key={`total-${types.join("-")}`}>
              <td
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  borderTop: "2px solid black",
                }}
              >
                Total
              </td>
              <td
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  borderTop: "2px solid black",
                }}
              >
                {totalCount}
              </td>
              <td
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  borderTop: "2px solid black",
                  borderBottom: isGroupA ? "2px solid black" : "none",
                }}
              >
                {isGroupA ? groupATotalAmount : totalAmount}
              </td>
            </tr>
          );
        }

        return { rows, totalCount, totalAmount };
      };

      // Render Group A
      const groupARendered = renderGroup(group1, { isGroupA: true });

      // Render Group B
      const groupBRendered = renderGroup(group2);

      return (
        <>
          {/* Group A Rows */}
          {groupARendered.rows}

          {/* Group B Header */}
          <tr style={{ borderTop: "2px solid black" }}>
          </tr>
          <tr>
            <th style={{ fontSize: "13px" }}>Parking Type</th>
            <th style={{ fontSize: "13px" }}>Count</th>
            <th style={{ fontSize: "13px" }}>Amount</th>
          </tr>

          {/* Group B Rows */}
          {groupBRendered.rows}
        </>
      );
    })()}
  </tbody>
</Table>



                <p className="receipt-footer">
                  <span style={{ fontSize: "10px", fontFamily: "Arial" }}>
                    We are not responsible for any vehicle damage or theft. Vehicles are parked at the owners risk. This receipt is valid for single-use only.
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
        )}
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
                      height="70"
                      width="90"
                      className="center-image"
                    />
                  ) : (
                    <div>Loading logo...</div>
                  )}
                  <div className="receipt-description">
                    <p style={{ margin: "3px" }}>
                      <strong>{sessionStorage.getItem("SiteName")}</strong>
                    </p>
                    <p style={{ margin: "3px" }}>MANAGED BY</p>
                    <p>
                      <strong>{companyName}</strong>
                    </p>
                  </div>

                  <h4 className="receipt-title">
                    Sales Date: {startDate} to {endDate}
                  </h4>

                  <p style={{ margin: "3px" }}>
                    <strong>Cashier :- {profileData.firstname}</strong>
                  </p>
                  <hr />
                  <Table>
                    <thead>
                      <tr
                        style={{
                          borderBottom: "1px solid black",
                        }}
                      >
                        <th style={{ fontSize: "13px" }}>Parking Type</th>
                        <th style={{ fontSize: "13px" }}>Count</th>
                        <th style={{ fontSize: "13px" }}>Amount</th>
                      </tr>
                    </thead>

                    <tbody>
                      {(() => {
                        const group1 = ["A)ParkingCharges", "B)Pass", "C)Penalty"];
                        const group2 = ["D)PaymentMode"];

                        const groupedData = salesData.reduce((acc, item) => {
                          if (!acc[item.Chargetype]) acc[item.Chargetype] = [];
                          acc[item.Chargetype].push(item);
                          return acc;
                        }, {});

                        const renderGroup = (types) => {
                          let rows = [];
                          let totalCount = 0;
                          let totalAmount = 0;

                          types.forEach((type) => {
                            if (groupedData[type]) {
                              groupedData[type]
                                .filter((item) => !(item.NoofCount === 0 && item.Amount === 0)) // <-- filter out 0+0 rows
                                .forEach((item, idx) => {
                                  rows.push(
                                    <tr key={`${type}-${idx}`}>
                                      <td style={{ fontSize: "12px" }}>{item.ParkingType}</td>
                                      <td style={{ fontSize: "12px" }}>{item.NoofCount}</td>
                                      <td style={{ fontSize: "12px" }}>{item.Amount}</td>
                                    </tr>
                                  );
                                  totalCount += item.NoofCount;
                                  totalAmount += item.Amount;
                                });
                            }
                          });

                          // Only show total if there's at least one visible row
                          if (rows.length > 0) {
                            rows.push(
                              <tr key={`total-${types.join("-")}`}>
                                <td
                                  style={{
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                    borderTop: "2px solid black",
                                  }}
                                >
                                  Total
                                </td>
                                <td
                                  style={{
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                    borderTop: "2px solid black",
                                  }}
                                >
                                  {totalCount}
                                </td>
                                <td
                                  style={{
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                    borderTop: "2px solid black",
                                  }}
                                >
                                  {totalAmount}
                                </td>
                              </tr>
                            );
                          }

                          return rows;
                        };

                        return (
                          <>
                            {renderGroup(group1)}
                            {renderGroup(group2)}
                          </>
                        );
                      })()}
                    </tbody>
                  </Table>

                  <p className="receipt-footer">
                    <span style={{ fontSize: "10px", fontFamily: "Arial" }}>
                      We are not responsible for any vehicle damage or theft. Vehicles are parked at
                      the owners risk. This receipt is valid for single-use only.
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

export default DateRangeReport;
