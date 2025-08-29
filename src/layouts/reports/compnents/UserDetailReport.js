import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  Button,
  Table,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import axios from "axios";
import "../css/userwise.css";
import "../css/tab.css"; // Import your CSS file for custom styling
import mplus from "../../../assets/images/mplus.png";
import "../../../assets/css/successgif.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import html2pdf from 'html2pdf.js';

const UserWiseReport = () => {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [userName, setUserName] = useState(""); // State for storing userName
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const receiptRef = useRef(null);
  const [totalAmount, setTotalAmount] = useState(0);
  const [totalPenalty, setTotalPenalty] = useState(0);
  const [logoSrc, setLogoSrc] = useState(null); // For dynamic logo
  const [companyName, setCompanyName] = useState("");
  const [reportType, setReportType] = useState("sitewise");
  const [sitewiseModalOpen, setSitewiseModalOpen] = useState(false);
  const [userwiseModalOpen, setUserwiseModalOpen] = useState(false);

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

  
  // const handleShowReport = async () => {
  //   try {
  //     setLoading(true);
  //     setErrorMessage("");

  //     const imei = sessionStorage.getItem("IMEI");
  //     const emailID = sessionStorage.getItem("Email");
  //     const password = sessionStorage.getItem("Password");
  //     const token = sessionStorage.getItem("Token");
  //     const siteId = sessionStorage.getItem("SiteId");
  //     const userId = sessionStorage.getItem("IdCustomer");

  //     if (!startDate || !endDate) {
  //       setErrorMessage("Please select both start and end dates.");
  //       return;
  //     }

  //     const baseData = {
  //       imei,
  //       emailID,
  //       password,
  //       token,
  //       siteId,
  //       userId,
  //       startdate: startDate.replace(/-/g, "/"),
  //       enddate: endDate.replace(/-/g, "/"),
  //     };

  //     if (reportType === "userwise") {
  //       const url = `/newapi/AppServerCall/getUserDetailReportUnionDateRange`;
  //       const response = await axios.post(url, baseData);

  //       if (response.data?.Data?.list && Array.isArray(response.data.Data.list)) {
  //         const list = response.data.Data.list;
  //         setReportData(list);

  //         const totalAmount = list.reduce((acc, item) => acc + parseFloat(item.amount || 0), 0);
  //         const totalPenalty = list.reduce(
  //           (acc, item) => acc + parseFloat(item.penaltyamount || 0),
  //           0
  //         );

  //         setTotalAmount(totalAmount);
  //         setTotalPenalty(totalPenalty);

  //         setUserwiseModalOpen(true); // 👈 Open userwise modal
  //       } else {
  //         setErrorMessage("No userwise data found.");
  //         setReportData([]);
  //       }
  //     } else if (reportType === "sitewise") {
  //       const url = `/newapi/AppServerCall/getSiteDetailReportUnionDateRange`;
  //       const response = await axios.post(url, baseData);

  //       if (response.data?.Data?.list && Array.isArray(response.data.Data.list)) {
  //         const list = response.data.Data.list;
  //         setReportData(list);

  //         const totalAmount = list.reduce((acc, item) => acc + parseFloat(item.amount || 0), 0);
  //         const totalPenalty = list.reduce(
  //           (acc, item) => acc + parseFloat(item.penaltyamount || 0),
  //           0
  //         );

  //         setTotalAmount(totalAmount);
  //         setTotalPenalty(totalPenalty);

  //         setSitewiseModalOpen(true); // 👈 Open sitewise modal
  //       } else {
  //         setErrorMessage("No sitewise data found.");
  //         setReportData([]);
  //       }
  //     }
  //   } catch (error) {
  //     console.error("Error fetching report:", error);
  //     setErrorMessage("Failed to fetch data. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

const handleShowReport = async () => {
  try {
    setLoading(true);
    setErrorMessage("");

    const imei = sessionStorage.getItem("IMEI");
    const emailID = sessionStorage.getItem("Email");
    const password = sessionStorage.getItem("Password");
    const token = sessionStorage.getItem("Token");
    const siteId = sessionStorage.getItem("SiteId");
    const userId = sessionStorage.getItem("IdCustomer");

    if (!startDate || !endDate) {
      setErrorMessage("Please select both start and end dates.");
      return;
    }

    const baseData = {
      imei,
      emailID,
      password,
      token,
      siteId,
      userId,
      startdate: startDate.replace(/-/g, "/"),
      enddate: endDate.replace(/-/g, "/"),
    };

    // 🔹 Direct Sitewise Report API Call
    const url = `/newapi/AppServerCall/getSiteDetailReportUnionDateRange`;
    const response = await axios.post(url, baseData);

    if (response.data?.Data?.list && Array.isArray(response.data.Data.list)) {
      const list = response.data.Data.list;
      setReportData(list);

      const totalAmount = list.reduce((acc, item) => acc + parseFloat(item.amount || 0), 0);
      const totalPenalty = list.reduce(
        (acc, item) => acc + parseFloat(item.penaltyamount || 0),
        0
      );

      setTotalAmount(totalAmount);
      setTotalPenalty(totalPenalty);

      setSitewiseModalOpen(true); // 👈 Only sitewise modal open
    } else {
      setErrorMessage("No sitewise data found.");
      setReportData([]);
    }
  } catch (error) {
    console.error("Error fetching sitewise report:", error);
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
        console.error("Max retries reached. Unable to fetch data.");
        setErrorMessage("Unable to fetch data after multiple attempts.");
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
        console.error("Max retries reached. Unable to fetch data.");
        setErrorMessage("Unable to fetch data after multiple attempts.");
      }
    }
  };

  const calculateTotalAmount = () => {
    return reportData
      .reduce((total, item) => {
        const amount = parseFloat(item.amount);
        if (!isNaN(amount) && amount >= 0) {
          return total + amount;
        }
        return total;
      }, 0)
      .toFixed(2);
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
        <Col md={8}>
          <Card className="formcard">
            <CardBody>
              <CardTitle tag="h6" className="cardt text-center">
               Sitewise Details Report
              </CardTitle>

              {/* {reportType === "" && (
                <Row className="text-center">
                  <Col md={6}>
                    <Button color="primary" block onClick={() => setReportType("userwise")}>
                      Userwise Details
                    </Button>
                  </Col>
                  <Col md={6}>
                    <Button color="secondary" block onClick={() => setReportType("sitewise")}>
                      Sitewise Details
                    </Button>
                  </Col>
                </Row>
              )} */}

              {reportType !== "" && (
                <>
                  <Row className="mt-3">
                    <Col md={6}>
                      <FormGroup>
                        <Label style={{ fontSize: "18px" }} for="startDate">
                          Start Date
                        </Label>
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
                        <Label style={{ fontSize: "18px" }} for="endDate">
                          End Date
                        </Label>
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
                    Show {reportType === "userwise" ? "Userwise" : "Sitewise"} Report
                  </Button>
                </>
              )}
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
                    <strong> User Details Report</strong>
                  </h4>
                  <div className="receipt-description">
                    <p>
                      <strong>
                        Date and Time: {new Date().toLocaleDateString()}{" "}
                        {new Date().toLocaleTimeString()}
                      </strong>
                    </p>
                  </div>

                  <Table responsive>
                    <thead>
                      <tr>
                        <th style={{ fontSize: "13px" }}>VEH</th>
                        <th style={{ fontSize: "13px" }}>VEH Type</th>
                        <th style={{ fontSize: "13px" }}>Amount</th>
                        <th style={{ fontSize: "13px" }}>Payment Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportData.map((item, index) => (
                        <tr key={index}>
                          <td style={{ fontSize: "12px" }}>{item.vehno}</td>
                          <td style={{ fontSize: "12px" }}>{item.vehtype}</td>
                          <td style={{ fontSize: "12px" }}>
                            {item.amount === "-" ? "N/A" : item.amount}
                          </td>
                          <td style={{ fontSize: "12px" }}>
                            {item.paymentmode === "-" ? "N/A" : item.paymentmode}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>

                  <div>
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
                  </div>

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

export default UserWiseReport;
