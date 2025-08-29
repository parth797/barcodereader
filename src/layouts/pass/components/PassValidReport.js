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

const PassValidReport = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [salesData, setSalesData] = useState([]);
  const [list, setList] = useState([]);
  const receiptRef = useRef(null);

  const [profileData] = useState({
    firstname: sessionStorage.getItem("UserName"),
  });
  const isPassValid = (endDateStr) => {
    if (!endDateStr) return false;

    const [day, month, year] = endDateStr.split(" ")[0].split("/");
    const endDate = new Date(`${year}-${month}-${day}`);
    const today = new Date();

    // Only check date part (remove time)
    const todayStr = today.toISOString().split("T")[0];
    const endDateStrOnly = endDate.toISOString().split("T")[0];

    return endDateStrOnly >= todayStr;
  };

  const handleShowReport = async () => {
    try {
      const imei = sessionStorage.getItem("IMEI");
      const emailID = sessionStorage.getItem("Email");
      const password = sessionStorage.getItem("Password");
      const token = sessionStorage.getItem("Token");
      const siteId = sessionStorage.getItem("SiteId");
      const userId = sessionStorage.getItem("IdCustomer");

      if (!imei || !emailID || !password || !token) {
        console.error("Required session parameters are missing");
        return;
      }

      // ✅ Define today for defaulting start and end date
      const today = new Date().toISOString().split("T")[0];
      const usedStartDate = startDate || today;
      const usedEndDate = endDate || today;

      const currentYear = new Date().getFullYear(); // e.g., 2025
      const currentMonth = String(new Date().getMonth() + 1).padStart(2, "0"); // "07" for July

      // Optional: Update state if needed to reflect in UI
      if (!startDate) setStartDate(today);
      if (!endDate) setEndDate(today);

      const url = `/newapi/AppServerCall/GetSiteWisePassReport`;
      const data = {
        imei,
        emailID,
        password,
        token,
        siteId,
        Month: currentMonth,
        Year: currentYear,
        // If needed by API:
        // startdate: usedStartDate,
        // enddate: usedEndDate,
      };

      const response = await axios.post(url, data);
      if (response.data?.Data?.PassListDetails) {
        console.log("sitewise data", response.data.Data);
        setList(response.data.Data.PassListDetails);
      } else {
        console.error("Unexpected API response:", response.data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // const calculateTotalCount = () => {
  //   return list
  //     .reduce((total, item) => {
  //       return total + (item.NoofCount && !isNaN(item.NoofCount) ? parseInt(item.NoofCount) : 0);
  //     }, 0)
  //     .toFixed(2);
  // };

  // const calculateTotalAmount = () => {
  //   return list
  //     .reduce((total, item) => {
  //       return total + (item.Amount && !isNaN(item.Amount) ? parseFloat(item.Amount) : 0);
  //     }, 0)
  //     .toFixed(2);
  // };

  const calculateTotalPassAmount = () => {
    return list
      .reduce((total, item) => {
        return (
          total + (item.passAmonut && !isNaN(item.passAmonut) ? parseFloat(item.passAmonut) : 0)
        );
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
                Valid Pass
              </CardTitle>

              <Button className="mybutton" color="info" block onClick={handleShowReport}>
                Show
              </Button>
            </CardBody>
          </Card>

          {list.length > 0 && (
            <Row className="justify-content-center mt-4">
              <Col md="10">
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
                        <strong>Pass Valid Report</strong>
                      </h4>
                      <div className="receipt-description">
                        <p>
                          <strong>
                            Date and Time: {new Date().toLocaleDateString()}{" "}
                            {new Date().toLocaleTimeString()}
                          </strong>
                        </p>
                      </div>

                      {list.length > 0 && (
                        <div>
                          <Table responsive>
                            <thead>
                              <tr>
                                <th style={{ fontSize: "13px" }}>Vehicle No</th>
                                <th style={{ fontSize: "13px" }}>End Date</th>
                              
                                <th style={{ fontSize: "13px" }}>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {list.map((item, index) => {
                                const valid = isPassValid(item.Enddate);
                                return (
                                  <tr key={index}>
                                    <td style={{ fontSize: "12px" }}>{item.vehno}</td>
                                    <td style={{ fontSize: "12px" }}>{item.Enddate}</td>
                                  
                                    <td
                                      style={{ fontSize: "12px", color: valid ? "green" : "red" }}
                                    >
                                      {valid ? "Valid" : "Invalid"}
                                    </td>
                                  </tr>
                                );
                              })}
                              <tr>
                                <td colSpan="2" style={{ fontSize: "13px", textAlign: "left", borderTop: '2px solid black' }}>
                                  <strong>Total:</strong>
                                </td>
                                <td colSpan="2" style={{ fontSize: "13px", textAlign: "left", borderTop: '2px solid black' }}>
                                  <strong>{calculateTotalPassAmount()}</strong>
                                </td>
                              </tr>
                            </tbody>
                          </Table>
                        </div>
                      )}

                      <p
                        className="receipt-footer"
                        style={{
                          textAlign: "center",
                          marginTop: "20px",
                          fontSize: "10px",
                          fontFamily: "Arial",
                        }}
                      >
                        We are not responsible for any vehicle damage or theft. Vehicles are parked
                        at the owner’s risk. This receipt is valid for single-use only.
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
                        <Button
                          className="w-100 mt-2"
                          color="primary"
                          onClick={() => printReceipt()}
                        >
                          Print Receipt
                        </Button>
                      </Col>
                    </Row>
                  </CardBody>
                </Card>
              </Col>
            </Row>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default PassValidReport;
