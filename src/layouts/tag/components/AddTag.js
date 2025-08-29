// import React, { useEffect, useState } from "react";
// import {
//   FormGroup,
//   Input,
//   Row,
//   Col,
//   Container,
//   Card,
//   Label,
//   Button,
//   CardHeader,
//   CardBody,
// } from "reactstrap";
// import { useNavigate } from "react-router-dom";
// import { FaArrowCircleLeft } from "react-icons/fa";
// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import axios from "axios";

// const AddTag = () => {
//   const navigate = useNavigate();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [errorMessage, setErrorMessage] = useState("");

//   const handleBack = () => {
//     navigate("/tag");
//   };

//   const handleTagprocess = () => {
//     navigate("/qrTag");
//   };

//   const checkSessionParams = () => {
//   const params = ["IMEI", "Email", "Password", "Token", "SiteId"];
//   const missing = params.filter((key) => !sessionStorage.getItem(key));

//   if (missing.length > 0) {
//     console.warn("Missing session parameters:", missing.join(", "));
//   } else {
//     console.log("All required session parameters are present.");
//   }
// };

// checkSessionParams();

// useEffect(() => {
//   const fetchProducts = async () => {
//     try {
//       const imei = sessionStorage.getItem("IMEI");
//       const emailID = sessionStorage.getItem("Email");
//       const password = sessionStorage.getItem("Password");
//       const token = sessionStorage.getItem("Token");
//       const siteId = sessionStorage.getItem("SiteId");

//       // check required parameters
//       if (!imei || !emailID || !password || !token || !siteId ) {
//         console.error("❌ Required session parameters are missing");
//         return;
//       }

//       // API Call
//       const response = await axios.post(
//         `/newapi/AppServerCall/GetProductList`,
//         {
//           params: {
//             imei,
//             emailID,
//             password,
//             token,
//             siteId,

//           },
//         }
//       );

//       console.log("✅ Products API response:", response.data);

//       // जर data मध्ये products असतील तर handle कर
//       if (response.data?.Data?.ProductList) {
//         const products = response.data.Data.ProductList;
//         console.log("Extracted products:", products);
//         // setProducts(products); // UI state ला save करायचं असेल तर
//       }
//     } catch (error) {
//       console.error("❌ Error fetching products:", error);
//     }
//   };

//   fetchProducts();
// }, []);

//   return (
//     <DashboardLayout>
//       <Container className="my-3" fluid style={{ fontSize: "14px" }}>
//         <Card className="shadow my-3">
//           <p>
//             <FaArrowCircleLeft onClick={handleBack} className="m-3" size={24} />
//           </p>
//           <CardHeader className="border-0 d-flex justify-content-between align-items-center ">
//             <div className="d-flex align-items-center">
//               <Input placeholder="search here" type="text" />
//               <Button className="" color="success" type="button">
//                 Search
//               </Button>
//             </div>
//           </CardHeader>
//           <CardBody>
//             <Row>
//               <Col md="6">
//                 <div>
//       {loading && <p>Loading...</p>}
//       {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
//       <ul>
//         {products.map((p, i) => (
//           <li key={i}>{p.SubProductName}</li>
//         ))}
//       </ul>
//     </div>
//               </Col>
//             </Row>

//             <div className="d-flex justify-content-end">
//               <Button
//                 className="m-2"
//                 color="primary"
//                 type="button"
//                 onClick={handleTagprocess}
//               >
//                 Tag process
//               </Button>
//             </div>
//           </CardBody>
//         </Card>
//       </Container>
//     </DashboardLayout>
//   );
// };

// export default AddTag;

import React, { useEffect, useState } from "react";
import {
  Input,
  Row,
  Col,
  Container,
  Card,
  Button,
  CardHeader,
  CardBody,
  FormGroup,
  Label,
  Alert,
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import { FaArrowCircleLeft, FaSearch, FaChevronDown } from "react-icons/fa";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import axios from "axios";

const AddTag = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [subProducts, setSubProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSubProduct, setSelectedSubProduct] = useState(null);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const [subProductDropdownOpen, setSubProductDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [subProductsLoading, setSubProductsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [customerList, setCustomerList] = useState([]);
  const [showSerialDropdown, setShowSerialDropdown] = useState(false);
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  // const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    serialNumber: "",
    customerName: "",
  });

  const email = sessionStorage.getItem("Email");
  const password = sessionStorage.getItem("Password");
  const imei = sessionStorage.getItem("IMEI");
  const token = sessionStorage.getItem("Token");
  const siteId = sessionStorage.getItem("SiteId");

  const handleBack = () => {
    navigate("/tag");
  };

  const handleTagprocess = () => {
    if (selectedProduct && selectedSubProduct && formData.customerId) {
      sessionStorage.setItem("selectedProduct", JSON.stringify(selectedProduct));
      sessionStorage.setItem("selectedSubProduct", JSON.stringify(selectedSubProduct));
      sessionStorage.setItem("serialNumber", formData.serialNumber);
      sessionStorage.setItem("customerName", formData.customerName);
      sessionStorage.setItem("customerId", formData.customerId); // ✅ store customerId

      navigate("/qrTag");
    } else {
      setErrorMessage("Please select a product, sub-product, and customer");
    }
  };

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await axios.post("/newapi/AppServerCall/GetCustomerList", null, {
          params: {
            imei: imei,
            emailID: email,
            password: password,
            token: token,
            siteId: siteId,
          },
        });

        console.log("Customer API response:", response.data);

        if (response.data?.Data?.CustomerList) {
          setCustomerList(response.data.Data.CustomerList);
        } else {
          console.error("Unexpected response format", response.data);
        }
      } catch (err) {
        console.error("Failed to fetch customers", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const imei = sessionStorage.getItem("IMEI");
      const emailID = sessionStorage.getItem("Email");
      const password = sessionStorage.getItem("Password");
      const token = sessionStorage.getItem("Token");
      const siteId = sessionStorage.getItem("SiteId");

      if (!imei || !emailID || !password || !token || !siteId) {
        console.error("❌ Required parameters are missing");
        setErrorMessage("Required parameters are missing. Please log in again.");
        setLoading(false);
        return;
      }

      const response = await axios.post(`/newapi/AppServerCall/GetProductList`, {
        imei,
        emailID,
        password,
        token,
        siteId,
      });

      console.log("✅ Products API response:", response.data);

      if (response.data?.Data?.ProductList) {
        setProducts(response.data.Data.ProductList);
      } else {
        console.error("❌ No products found in response");
        setErrorMessage(response.data?.Message || "No products found");
      }
    } catch (error) {
      console.error("❌ Error fetching products:", error);
      if (error.response?.data?.Message) {
        setErrorMessage(error.response.data.Message);
      } else {
        setErrorMessage("Error fetching products. Please check your connection and try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchSubProducts = async (productId) => {
    try {
      setSubProductsLoading(true);
      const imei = sessionStorage.getItem("IMEI");
      const emailID = sessionStorage.getItem("Email");
      const password = sessionStorage.getItem("Password");
      const token = sessionStorage.getItem("Token");
      const siteId = sessionStorage.getItem("SiteId");

      const response = await axios.post(`/newapi/AppServerCall/GetSubProductList`, {
        imei,
        emailID,
        password,
        token,
        siteId,
        ItemID: productId,
      });

      console.log("✅ SubProducts API response:", response.data);

      if (response.data?.Data?.SubProductList) {
        setSubProducts(response.data.Data.SubProductList);
      } else {
        console.error("❌ No sub-products found in response");
        setErrorMessage(response.data?.Message || "No sub-products found");
      }
    } catch (error) {
      console.error("❌ Error fetching sub-products:", error);
      if (error.response?.data?.Message) {
        setErrorMessage(error.response.data.Message);
      } else {
        setErrorMessage("Error fetching sub-products. Please check your connection and try again.");
      }
    } finally {
      setSubProductsLoading(false);
    }
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setSelectedSubProduct(null);
    setSubProducts([]);
    fetchSubProducts(product.ID);
    setProductDropdownOpen(false);
  };

  const handleSubProductSelect = (subProduct) => {
    setSelectedSubProduct(subProduct);
    setSubProductDropdownOpen(false);
  };

  const toggleProductDropdown = () => {
    setProductDropdownOpen((prevState) => !prevState);
  };

  const toggleSubProductDropdown = () => {
    setSubProductDropdownOpen((prevState) => !prevState);
  };

  const filteredProducts = products.filter(
    (product) =>
      product.ProductName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.Description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "serialNumber") {
      const found = customerList.find((c) => c.SerialNumber?.toLowerCase() === value.toLowerCase());

      setFormData((prev) => ({
        ...prev,
        serialNumber: value,
        customerName: found ? found.Name : "",
        customerId: found ? found.ID : null, // add customerId
      }));
    } else if (name === "customerName") {
      const found = customerList.find((c) => c.Name?.toLowerCase() === value.toLowerCase());

      setFormData((prev) => ({
        ...prev,
        customerName: value,
        serialNumber: found ? found.SerialNumber : "",
        customerId: found ? found.ID : null, // add customerId
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <DashboardLayout>
      <Container className="my-3" fluid style={{ fontSize: "14px" }}>
        <Card className="shadow my-3">
          <CardHeader className="d-flex align-items-center">
            <FaArrowCircleLeft
              onClick={handleBack}
              className="me-3"
              size={24}
              style={{ cursor: "pointer" }}
            />
            <h4 className="mb-0">Add Tag - Product Selection</h4>
          </CardHeader>

          <CardBody>
            <Row>
              <Col md="6">
                <Card className="shadow-sm border-0 mb-4">
                  <CardHeader className="bg-light">
                    <h6 className="mb-0 text-primary">Serial Number</h6>
                  </CardHeader>
                  <CardBody>
                    {/* Serial Number Search Bar */}
                    <FormGroup className="position-relative">
                      <Label for="serialNumber" className="fw-bold">
                        Search Serial Number
                      </Label>
                      <Input
                        type="text"
                        id="serialNumber"
                        name="serialNumber"
                        placeholder="Enter Serial Number"
                        value={formData.serialNumber}
                        onChange={(e) => {
                          handleChange(e);
                          setShowSerialDropdown(true); // show dropdown on typing
                        }}
                        onBlur={() => setTimeout(() => setShowSerialDropdown(false), 150)} // hide after click
                        autoComplete="off"
                      />
                      {showSerialDropdown && formData.serialNumber && (
                        <div
                          className="position-absolute bg-white border rounded w-100 mt-1"
                          style={{ zIndex: 1050, maxHeight: "200px", overflowY: "auto" }}
                        >
                          {customerList
                            .filter((c) =>
                              c.SerialNumber?.toLowerCase().includes(
                                formData.serialNumber.toLowerCase()
                              )
                            )
                            .map((c, index) => (
                              <div
                                key={index}
                                className="p-2 search-item"
                                style={{ cursor: "pointer" }}
                                onClick={() => {
                                  setFormData({
                                    serialNumber: c.SerialNumber,
                                    customerName: c.Name,
                                    customerId: c.ID, // ✅ customerId
                                  });
                                  setShowSerialDropdown(false);
                                }}
                              >
                                <div className="fw-bold">{c.SerialNumber}</div>
                                <small className="text-muted">{c.Name}</small>
                              </div>
                            ))}
                        </div>
                      )}
                    </FormGroup>
                  </CardBody>
                </Card>
              </Col>

              <Col md="6">
                <Card className="shadow-sm border-0 mb-4">
                  <CardHeader className="bg-light">
                    <h6 className="mb-0 text-primary">Customer Name</h6>
                  </CardHeader>
                  <CardBody>
                    <FormGroup className="position-relative">
                      <Label for="customerName" className="fw-bold">
                        Search Customer Name
                      </Label>
                      <Input
                        type="text"
                        id="customerName"
                        name="customerName"
                        placeholder="Enter Customer Name"
                        value={formData.customerName}
                        onChange={(e) => {
                          handleChange(e);
                          setShowCustomerDropdown(true);
                        }}
                        onBlur={() => setTimeout(() => setShowCustomerDropdown(false), 150)}
                        autoComplete="off"
                      />
                      {showCustomerDropdown && formData.customerName && (
                        <div
                          className="position-absolute bg-white border rounded w-100 mt-1"
                          style={{
                            zIndex: 1050,
                            maxHeight: "200px",
                            overflowY: "auto",
                          }}
                        >
                          {customerList
                            .filter((c) =>
                              c.Name?.toLowerCase().includes(formData.customerName.toLowerCase())
                            )
                            .map((c, index) => (
                              <div
                                key={index}
                                className="p-2 search-item"
                                style={{ cursor: "pointer" }}
                                onClick={() => {
                                  setFormData({
                                    serialNumber: c.SerialNumber,
                                    customerName: c.Name,
                                    customerId: c.ID, // ✅ customerId
                                  });
                                  setShowCustomerDropdown(false);
                                }}
                              >
                                <div className="fw-bold">{c.Name}</div>
                                <small className="text-muted">{c.SerialNumber}</small>
                              </div>
                            ))}
                        </div>
                      )}
                    </FormGroup>
                  </CardBody>
                </Card>
              </Col>
            </Row>

            <Row>
              <Col md="6">
                <Card className="shadow-sm border-0 mb-4">
                  <CardHeader className="bg-light">
                    <h6 className="mb-0 text-primary">Product Selection</h6>
                  </CardHeader>
                  <CardBody>
                    <FormGroup>
                      <Label for="product" className="fw-bold">
                        Select Product
                      </Label>
                      {loading ? (
                        <div className="text-center">
                          <div
                            className="spinner-border spinner-border-sm text-primary"
                            role="status"
                          >
                            <span className="visually-hidden">Loading...</span>
                          </div>
                          <small className="ms-2">Loading products...</small>
                        </div>
                      ) : (
                        <Dropdown isOpen={productDropdownOpen} toggle={toggleProductDropdown}>
                          <DropdownToggle
                            caret
                            color="outline-primary"
                            className="w-100 d-flex justify-content-between align-items-center"
                          >
                            {selectedProduct ? selectedProduct.ProductName : "Select a Product"}
                            <FaChevronDown size={12} />
                          </DropdownToggle>
                          <DropdownMenu
                            className="w-100"
                            style={{ maxHeight: "300px", overflowY: "auto" }}
                          >
                            {filteredProducts.length === 0 ? (
                              <DropdownItem disabled>No products available</DropdownItem>
                            ) : (
                              filteredProducts.map((product, index) => (
                                <DropdownItem
                                  key={index}
                                  onClick={() => handleProductSelect(product)}
                                  active={selectedProduct?.ID === product.ID}
                                >
                                  <div>
                                    <div className="fw-bold">{product.ProductName}</div>
                                    {/* <small className="text-muted">{product.Description}</small> */}
                                    {/* <div className="d-flex mt-1">
                                      <small className="me-3">ID: {product.ID}</small>
                                      <small>Site: {product.SiteName}</small>
                                    </div> */}
                                  </div>
                                </DropdownItem>
                              ))
                            )}
                          </DropdownMenu>
                        </Dropdown>
                      )}
                    </FormGroup>
                  </CardBody>
                </Card>
              </Col>

              <Col md="6">
                <Card className="shadow-sm border-0">
                  <CardHeader className="bg-light">
                    <h6 className="mb-0 text-primary">Sub-Product Selection</h6>
                  </CardHeader>
                  <CardBody>
                    <FormGroup>
                      <Label for="subProduct" className="fw-bold">
                        Select Sub-Product
                      </Label>
                      {subProductsLoading ? (
                        <div className="text-center">
                          <div
                            className="spinner-border spinner-border-sm text-primary"
                            role="status"
                          >
                            <span className="visually-hidden">Loading...</span>
                          </div>
                          <small className="ms-2">Loading sub-products...</small>
                        </div>
                      ) : !selectedProduct ? (
                        <Alert color="info" className="py-2 mb-0">
                          <small>Please select a product first</small>
                        </Alert>
                      ) : subProducts.length === 0 ? (
                        <Alert color="warning" className="py-2 mb-0">
                          <small>No sub-products available for this product.</small>
                        </Alert>
                      ) : (
                        <Dropdown isOpen={subProductDropdownOpen} toggle={toggleSubProductDropdown}>
                          <DropdownToggle
                            caret
                            color="outline-primary"
                            className="w-100 d-flex justify-content-between align-items-center"
                            disabled={!selectedProduct || subProducts.length === 0}
                          >
                            {selectedSubProduct
                              ? selectedSubProduct.SubProductType
                              : "Select Sub-Product"}
                            <FaChevronDown size={12} />
                          </DropdownToggle>
                          <DropdownMenu
                            className="w-100"
                            style={{ maxHeight: "300px", overflowY: "auto" }}
                          >
                            {subProducts.map((subProduct, index) => (
                              <DropdownItem
                                key={index}
                                onClick={() => handleSubProductSelect(subProduct)}
                                active={
                                  selectedSubProduct?.SubProductID === subProduct.SubProductID
                                }
                              >
                                <div>
                                  <small className="text-muted">{subProduct.Description}</small>
                                  {/* <div className="fw-bold">{subProduct.ItemName}</div>
                                 
                                  <div className="mt-1">
                                    <small>ID: {subProduct.SubProductID}</small>
                                  </div> */}
                                </div>
                              </DropdownItem>
                            ))}
                          </DropdownMenu>
                        </Dropdown>
                      )}
                    </FormGroup>
                  </CardBody>
                </Card>
              </Col>
            </Row>

            <div className="d-flex justify-content-end mt-4">
              <Button className="m-2" color="secondary" type="button" onClick={handleBack}>
                Cancel
              </Button>
              <Button
                className="m-2"
                color="primary"
                type="button"
                onClick={handleTagprocess}
                disabled={!selectedProduct || !selectedSubProduct}
              >
                Start Tag Process
              </Button>
            </div>
          </CardBody>
        </Card>
      </Container>

      <style>
        {`
          .dropdown-toggle::after {
            margin-left: auto;
          }
          .dropdown-item.active, .dropdown-item:active {
            background-color: #0d6efd;
          }
          .dropdown-menu {
            border: 1px solid rgba(0,0,0,.15);
            box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
          }
        `}
      </style>
    </DashboardLayout>
  );
};

export default AddTag;
