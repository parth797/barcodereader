import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Card, CardBody, CardTitle, Button, Table } from "reactstrap";
import axios from "axios";
import "../css/userwise.css";
import "../css/tab.css"; // Import your CSS file for custom styling
import mplus from "../../../assets/images/mplus.png";
import "../../../assets/css/successgif.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const GetUserDetailsCountReport = () => {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [userName, setUserName] = useState(""); // State for storing userName
  const [userSaleList, setUserSaleList] = useState([]);

  const receiptRef = useRef(null);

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

  useEffect(() => {
    // Retrieve userName from sessionStorage on component mount
    const storedUserName = sessionStorage.getItem("UserName");
    if (storedUserName) {
      setUserName(storedUserName);
    }
  }, []);

  const handleShowReport = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const imei = sessionStorage.getItem("IMEI");
      const emailID = sessionStorage.getItem("Email");
      const password = sessionStorage.getItem("Password");
      const token = sessionStorage.getItem("Token");
      const siteId = sessionStorage.getItem("SiteId");
      const deviceId = sessionStorage.getItem("DeviceId");
      const userId = sessionStorage.getItem("IdCustomer");

      if (!imei || !emailID || !password || !token || !userName) {
        console.error("Required session parameters are missing");
        setErrorMessage("Required session parameters are missing.");
        return;
      }

      const url = `/newapi/AppServerCall/getUserDetailsCountReport`;
      const data = {
        imei,
        emailID,
        password,
        token,
        siteId,
        deviceId,
        userId,
      };

      const response = await axios.post(url, data);

      console.log("User and Site wise sales data:", response.data);

      if (response.data && response.data.Data) {
        setUserSaleList(response.data.Data.UserSalelist || []);
      } else {
        console.error("Unexpected data format:", response.data);
        setUserSaleList([]);
      }
    } catch (error) {
      console.error(
        "Error fetching user and site wise sales data:",
        error.response?.data || error.message
      );
      setErrorMessage("Error fetching user and site wise sales data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalAmount = () => {
    return userSaleList
      .reduce((total, item) => {
        return total + (item.Amount && !isNaN(item.Amount) ? parseFloat(item.Amount) : 0);
      }, 0)
      .toFixed(2);
  };

  const calculateTotalCount = () => {
  return userSaleList
    .reduce((total, item) => {
      return total + (item.NoofCount && !isNaN(item.NoofCount) ? parseInt(item.NoofCount) : 0);
    }, 0)
     .toFixed(2);;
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
    receiptElement.style.padding = "10px";
    receiptElement.style.margin = "10px";
    receiptElement.style.boxSizing = "border-box";

    html2canvas(receiptElement, { scale: 1.5 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save("User wise sales data Report.pdf");

      // Reset the style after generating the PDF
      receiptElement.style.cssText = originalStyle;
    });
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md="8">
          <Card className="formcard">
            <CardBody>
              <CardTitle tag="h6" className="cardt text-center">
                User Wise Report
              </CardTitle>
              <Button
                className="mybutton"
                color="info"
                block
                onClick={handleShowReport}
                disabled={loading}
              >
                {loading ? "Loading..." : "Show"}
              </Button>
            </CardBody>
          </Card>
        </Col>
      </Row>

      {errorMessage && (
        <Row className="justify-content-center mt-4">
          <Col md="8">
            <Card>
              <CardBody>
                <CardTitle tag="h6" className="cardt text-center text-danger">
                  {errorMessage}
                </CardTitle>
              </CardBody>
            </Card>
          </Col>
        </Row>
      )}

      {userSaleList.length > 0 && (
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
                  </div>

                  <h4 className="receipt-title" style={{ color: "black" }}>
                    <strong>User Count Report</strong>
                  </h4>
                  <div className="receipt-description">
                    <p>
                      <strong>
                        Date and Time: {new Date().toLocaleDateString()}{" "}
                        {new Date().toLocaleTimeString()}
                      </strong>
                    </p>
                  </div>

                  {userSaleList.length > 0 && (
                    <div>
                      <Table responsive>
                        <thead>
                          <tr>
                            <th style={{ fontSize: "13px" }}>Parking Type</th>
                            <th style={{ fontSize: "13px" }}>No. of Count</th>
                            <th style={{ fontSize: "13px" }}>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {userSaleList.map((item, index) => (
                            <tr key={index}>
                              <td style={{ fontSize: "12px" }}>{item.ParkingType}</td>
                              <td style={{ fontSize: "12px" }}>{item.NoofCount}</td>
                              <td style={{ fontSize: "12px" }}>{item.Amount}</td>
                            </tr>
                          ))}
                           <tr>
  <td style={{ fontSize: "13px", textAlign: "left" }}>
    <strong>Total:</strong>
  </td>
  <td style={{ fontSize: "13px", textAlign: "left" }}>
    <strong>{calculateTotalCount()}</strong>
  </td>
  <td style={{ fontSize: "13px", textAlign: "left" }}>
    <strong>{calculateTotalAmount()}</strong>
  </td>
</tr>

                        </tbody>
                      </Table>
                    </div>
                  )}

                  {/* <div>
                    <tr>
                      <td
                        colSpan="2"
                        className="text-left"
                        style={{ fontSize: "13px", textAlign: "left" }}
                        
                      >
                        <strong>Total:</strong>
                      </td>
                      
                      <td style={{ fontSize: "13px", textAlign: "left" }} className="text-left">
                        <strong>{calculateTotalAmount()}</strong>
                      </td>
                    </tr>
                  </div> */}

                  <p
                    className="receipt-footer"
                    style={{
                      textAlign: "center",
                      marginTop: "20px",
                      fontSize: "10px",
                      fontFamily: "Arial",
                    }}
                  >
                    We are not responsible for any vehicle damage or theft. Vehicles are parked at
                    the owner’s risk. This receipt is valid for single-use only.
                  </p>
                </div>
                <Row>
                  <Col md={6}>
                    <Button
                      className="w-100 mt-2"
                      color="secondary"
                      onClick={() => generatePDF(receiptRef)}
                    >
                      Download PDF
                    </Button>
                  </Col>
                  <Col md={6}>
                    <Button className="w-100 mt-2" color="primary" onClick={() => printReceipt()}>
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

export default GetUserDetailsCountReport;
