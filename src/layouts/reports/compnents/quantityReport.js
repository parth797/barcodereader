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
import html2pdf from "html2pdf.js";

const QuantityReport = () => {
  
  const [showDateInputs, setShowDateInputs] = useState(false);
  const [reportType, setReportType] = useState("sitewise");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [salesData, setSalesData] = useState([]);
  const receiptRef = useRef(null);
  const [showModal, setShowModal] = useState(false);
  const [userData, setUserData] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [product, setProduct] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  
  const [profileData] = useState({
    firstname: sessionStorage.getItem("UserName"),
  });
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [errorProducts, setErrorProducts] = useState("");

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const email = sessionStorage.getItem("Email");
        const password = sessionStorage.getItem("Password");
        const imei = sessionStorage.getItem("IMEI");
        const token = sessionStorage.getItem("Token");
        const siteId = sessionStorage.getItem("SiteId");

        if (!email || !password || !imei || !token || !siteId) {
          return; // handle missing info
        }

        // Using POST with query params properly
        const response = await axios.post("/newapi/AppServerCall/GetProductList", null, {
          params: { imei, emailID: email, password, token, siteId },
        });

        if (response.data?.ShResult === 100 && response.data?.Data?.ProductList) {
          setProducts(response.data.Data.ProductList);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      }
    };

    fetchProductData();
  }, []);

  // Fetch customer data from API on component mount
  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        setLoading(true);
        setErrorMessage("");
        const email = sessionStorage.getItem("Email");
        const password = sessionStorage.getItem("Password");
        const imei = sessionStorage.getItem("IMEI");
        const token = sessionStorage.getItem("Token");
        const siteId = sessionStorage.getItem("SiteId");

        if (!email || !password || !imei || !token || !siteId) {
          setErrorMessage("Missing authentication parameters. Please login again.");
          setLoading(false);
          return;
        }

        const response = await axios.post("/newapi/AppServerCall/GetCustomerList", null, {
          params: { imei, emailID: email, password, token, siteId },
        });

        if (response.data?.ShResult === 100 && response.data?.Data?.CustomerList) {
          setCustomers(response.data.Data.CustomerList);
          setFilteredCustomers(response.data.Data.CustomerList); // If you want to filter later
        } else {
          setErrorMessage(response.data?.Message || "No customer data found");
        }
      } catch (error) {
        setErrorMessage("Failed to fetch customer data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerData();
  }, []);


const handleShowReport = async () => {
  try {
    // Fetch session data
    const imei = sessionStorage.getItem("IMEI");
    const emailID = sessionStorage.getItem("Email");
    const password = sessionStorage.getItem("Password");
    const token = sessionStorage.getItem("Token");
    const siteId = sessionStorage.getItem("SiteId");

    if (!imei || !emailID || !password || !token || !siteId) {
      console.error("❌ Required session parameters are missing");
      return;
    }

    // Request params
    const params = {
      imei,
      emailID,
      password,
      token,
      siteId,
      CustID: customerName,
      ProductID: product,
      type: 3,
      Startdate: startDate.replace(/-/g, "/"),
      Enddate: endDate.replace(/-/g, "/"),
    };

    // Use POST with params in the third argument under `params`
    const response = await axios.post(
      '/newapi/AppServerCall/GetQuantityCountReprt',
      null,
      { params }
    );
    const details = response.data?.Data?.QuantityProductDetails;
    
    if (!details || !Array.isArray(details)) {
      console.error("⚠ Unexpected API response:", response.data);
      setSalesData([]);
      return;
    }

    setSalesData(details);
    console.log("API Response:", response.data);
console.log("QuantityProductDetails:", response.data?.Data?.QuantityProductDetails);
    

    console.log(Array.isArray(details), details.length);
// Should print: true 1
  } catch (error) {
    console.error("Error fetching report:", error);
    setSalesData([]);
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
    const buttons = document.querySelectorAll(".hide-during-pdf");
    buttons.forEach((btn) => (btn.style.display = "none"));

    const element = receiptRef.current;

    const opt = {
      margin: [10, 10], // top-bottom, left-right
      filename: "Date_Range_Report.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["avoid-all", "css", "legacy"] }, // Rows cut hone se bachata hai
    };

    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => {
        buttons.forEach((btn) => (btn.style.display = "block"));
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
                Quantitywise Allocation Report
              </CardTitle>

              {reportType !== "" && (
                <>
                  <Row>
                    {/* Customer Name Dropdown */}
                    <Input
                    className="my-2"
                      type="select"
                      id="customerName"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    >
                      <option value="">-- Select Customer --</option>
                      {customers.map((cust) => (
                        <option key={cust.CustomerID} value={cust.CustomerID}>
                          {cust.Name}
                        </option>
                      ))}
                    </Input>

                    {/* Products Dropdown */}
                    <Input
                      type="select"
                      id="product"
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                    >
                      <option value="">-- Select Product --</option>
                      {products.map((prod) => (
                        <option key={prod.ID} value={prod.ID}>
                          {prod.ProductName}
                        </option>
                      ))}
                    </Input>
                  </Row>

                  <Row>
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
                    Show Quantitywise Report
                  </Button>
                </>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>

   {salesData.length > 0 ? (
  <Row className="justify-content-center mt-4">
    <Col md="10">
      <Card>
        <CardBody>
          <h5 className="text-center">Quantity Report</h5>
          <Table bordered striped>
            <thead>
              <tr>
                <th>Customer</th><th>Product</th><th>Quantity</th><th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {salesData.map((item, index) => (
                <tr key={index}>
                  <td>{item.Customer}</td>
                  <td>{item.Product}</td>
                  <td>{item.Quantity}</td>
                  <td>{item.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </Col>
  </Row>
) : (
  <div className="text-center mt-4">No report data found.</div>
)}


    </Container>
  );
};

export default QuantityReport;
