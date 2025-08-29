
// import React, { useState } from "react";
// import {
//   FormGroup,
//   Form,
//   Input,
//   Row,
//   Col,
//   Container,
//   Card,
//   Label,
//   Button,
// } from "reactstrap";
// import { FaArrowCircleLeft } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";

// const AddCustomer = () => {
//   const navigate = useNavigate();

//   const handleBack = () => {
//     navigate("/customer");
//   };

//   // ---------------- STATE ----------------
//   const [formData, setFormData] = useState({
//     Name: "",
//     Email: "",
//     Age: "",
//     Contact: "",
//     Pincode: "",
//     Address: "",
//     Area: "",
//     District: "",
//     City: "",
//     State: "",
//     Country: "",
//     DOB: "",
//     Gender: "",
//     Qualification: "",
//     DocumentName: "",
//     DocumentNumber: "",
//     CustomerType: "Individual",
//     GSTNumber: "",
//     OrgName: "",
//     OrgAdd: "",
//     SiteID: "S001",
//     SiteName: "Gurgaon Main Site",
//     Longitude: "77.0456",
//     Latitude: "28.4583",
//     ImageData: null,
//     ImageBinaryData: null,
//     ImagePath: null,
//     ImageExtension: ".jpg",
//     ImageName: "farmer_photo",
//     Status: true,
//   });

//   // ---------------- HANDLE CHANGE ----------------
//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (files) {
//       setFormData({ ...formData, [name]: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   // ---------------- SUBMIT ----------------
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const payload = {
//       imei: "cd8220048950e031",
//       emailID: "bansodepa@gmail.com",
//       password: "a2a2",
//       token: "DE8F1CB0DB025D1F36623A8013A98B895F9DECA3",
//       ...formData,
//     };

//     try {
//       const response = await fetch("/newapi/AppServerCall/AddCustomer", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!response.ok) throw new Error("Something went wrong");

//       const result = await response.json();
//       alert("Customer Added Successfully ✅");
//       console.log("Response:", result);

//       navigate("/customer");
//     } catch (error) {
//       console.error("Error:", error);
//       alert("Failed to Add Customer ❌");
//     }
//   };

//   // Common styles
//   const fieldStyle = { padding: "8px", fontSize: "14px" };
//   const labelStyle = { padding: "6px 0", fontWeight: "500" };

//   // ---------------- RENDER ----------------
//   return (
//     <DashboardLayout>
//       <Container fluid style={{ fontSize: "14px" }}>
//         <Row>
//           <Col md="12">
//             <Card className="shadow border-0 w-100 my-3 p-3">
//               <p>
//                 <FaArrowCircleLeft
//                   onClick={handleBack}
//                   className="m-3"
//                   size={24}
//                   style={{ cursor: "pointer" }}
//                 />
//               </p>
//               <div className="col mt-3">
//                 <Form onSubmit={handleSubmit}>
//                   {/* Name & Email */}
//                   <Row>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Name</Label>
//                         <Input
//                           name="Name"
//                           value={formData.Name}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="Name"
//                         />
//                       </FormGroup>
//                     </Col>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Email</Label>
//                         <Input
//                           name="Email"
//                           value={formData.Email}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           type="email"
//                           placeholder="Email Address"
//                         />
//                       </FormGroup>
//                     </Col>
//                   </Row>

//                   {/* Age & Contact */}
//                   <Row>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Age</Label>
//                         <Input
//                           name="Age"
//                           value={formData.Age}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           type="number"
//                           placeholder="Age"
//                         />
//                       </FormGroup>
//                     </Col>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Contact</Label>
//                         <Input
//                           name="Contact"
//                           value={formData.Contact}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="Phone Number"
//                         />
//                       </FormGroup>
//                     </Col>
//                   </Row>

//                   {/* Address & Area */}
//                   <Row>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Address</Label>
//                         <Input
//                           name="Address"
//                           value={formData.Address}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="Address"
//                         />
//                       </FormGroup>
//                     </Col>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Area</Label>
//                         <Input
//                           name="Area"
//                           value={formData.Area}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="Area"
//                         />
//                       </FormGroup>
//                     </Col>
//                   </Row>

//                   {/* District & City */}
//                   <Row>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>District</Label>
//                         <Input
//                           name="District"
//                           value={formData.District}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="District"
//                         />
//                       </FormGroup>
//                     </Col>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>City</Label>
//                         <Input
//                           name="City"
//                           value={formData.City}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="City"
//                         />
//                       </FormGroup>
//                     </Col>
//                   </Row>

//                   {/* State & Country */}
//                   <Row>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>State</Label>
//                         <Input
//                           name="State"
//                           value={formData.State}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="State"
//                         />
//                       </FormGroup>
//                     </Col>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Country</Label>
//                         <Input
//                           name="Country"
//                           value={formData.Country}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="Country"
//                         />
//                       </FormGroup>
//                     </Col>
//                   </Row>

//                   {/* Pin Code & DOB */}
//                   <Row>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Pin Code</Label>
//                         <Input
//                           name="Pincode"
//                           value={formData.Pincode}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="Pin Code"
//                         />
//                       </FormGroup>
//                     </Col>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Date of Birth</Label>
//                         <Input
//                           name="DOB"
//                           value={formData.DOB}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           type="date"
//                         />
//                       </FormGroup>
//                     </Col>
//                   </Row>

//                   {/* Gender & Qualification */}
//                   <Row>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Gender</Label>
//                         <Input
//                           name="Gender"
//                           value={formData.Gender}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           type="select"
//                         >
//                           <option value="">-- Select Gender --</option>
//                           <option value="Male">Male</option>
//                           <option value="Female">Female</option>
//                           <option value="Other">Other</option>
//                         </Input>
//                       </FormGroup>
//                     </Col>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Qualification</Label>
//                         <Input
//                           name="Qualification"
//                           value={formData.Qualification}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="Qualification"
//                         />
//                       </FormGroup>
//                     </Col>
//                   </Row>

//                   {/* Document Name & Number */}
//                   <Row>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Document Name</Label>
//                         <Input
//                           name="DocumentName"
//                           value={formData.DocumentName}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="Document Name"
//                         />
//                       </FormGroup>
//                     </Col>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Document Number</Label>
//                         <Input
//                           name="DocumentNumber"
//                           value={formData.DocumentNumber}
//                           onChange={handleChange}
//                           style={fieldStyle}
//                           placeholder="Document Number"
//                         />
//                       </FormGroup>
//                     </Col>
//                   </Row>

//                  {/* Customer Type */}
// <Row>
//   <Col md="6">
//     <FormGroup>
//       <Label style={labelStyle}>Customer Type</Label>
//       <Input
//         name="CustomerType"
//         value={formData.CustomerType}
//         onChange={handleChange}
//         style={fieldStyle}
//         type="select"
//       >
//         <option value="Individual">Individual</option>
//         <option value="Organization">Organization</option>
//       </Input>
//     </FormGroup>
//   </Col>
// </Row>

// {/* Conditionally show GST & Organization fields */}
// {formData.CustomerType === "Organization" && (
//   <>

//    <Row>
//       <Col md="6">
//         <FormGroup>
//           <Label style={labelStyle}>Organization Name</Label>
//           <Input
//             name="OrgName"
//             value={formData.OrgName}
//             onChange={handleChange}
//             style={fieldStyle}
//             placeholder="Organization Name"
//           />
//         </FormGroup>
//       </Col>
//       <Col md="6">
//         <FormGroup>
//           <Label style={labelStyle}>Organization Address</Label>
//           <Input
//             name="OrgAdd"
//             value={formData.OrgAdd}
//             onChange={handleChange}
//             style={fieldStyle}
//             placeholder="Organization Address"
//           />
//         </FormGroup>
//       </Col>
//     </Row>

//     <Row>
//       <Col md="6">
//         <FormGroup>
//           <Label style={labelStyle}>GST Number</Label>
//           <Input
//             name="GSTNumber"
//             value={formData.GSTNumber}
//             onChange={handleChange}
//             style={fieldStyle}
//             placeholder="GST Number"
//           />
//         </FormGroup>
//       </Col>
//     </Row>

   
//   </>
// )}

//                   {/* Farmer Photo
//                   <Row>
//                     <Col md="6">
//                       <FormGroup>
//                         <Label style={labelStyle}>Farmer Photo</Label>
//                         <Input
//                           name="ImageData"
//                           type="file"
//                           onChange={handleChange}
//                           style={fieldStyle}
//                         />
//                       </FormGroup>
//                     </Col>
//                   </Row> */}

//                   <Button className="m-2" color="primary" type="submit">
//                     Submit
//                   </Button>
//                 </Form>
//               </div>
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     </DashboardLayout>
//   );
// };

// export default AddCustomer;



import React, { useState, useEffect } from "react";
import {
  FormGroup,
  Form,
  Input,
  Row,
  Col,
  Container,
  Card,
  Label,
  Button,
} from "reactstrap";
import { FaArrowCircleLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";

const AddCustomer = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/customer");
  };

  // ---------------- STATE ----------------
  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Age: "",
    Contact: "",
    Pincode: "",
    Address: "",
    Area: "",
    District: "",
    City: "",
    State: "",
    Country: "",
    DOB: "",
    Gender: "",
    Qualification: "",
    DocumentName: "",
    DocumentNumber: "",
    CustomerType: "Individual",
    GSTNumber: "",
    OrgName: "",
    OrgAdd: "",
    SiteID: "",       // will be set from sessionStorage
    SiteName: "",     // will be set from sessionStorage
    Longitude: "77.0456",
    Latitude: "28.4583",
    ImageData: null,
    ImageBinaryData: null,
    ImagePath: null,
    ImageExtension: ".jpg",
    ImageName: "farmer_photo",
    Status: true,
  });

  // ---------------- GET LOGGED-IN SITE INFO ----------------
 useEffect(() => {
  setFormData((prev) => ({
    ...prev,
    SiteID: sessionStorage.getItem("SiteId") || "S001",
    SiteName: sessionStorage.getItem("SiteName") || "Default Site",
  }));
}, []);

  // ---------------- HANDLE CHANGE ----------------
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      imei: sessionStorage.getItem("IMEI") || "",
      emailID: sessionStorage.getItem("Email") || "",
      password: sessionStorage.getItem("Password") || "",
      token: sessionStorage.getItem("Token") || "",
      ...formData,
    };

     console.log("Submitting Payload:", payload);

    try {
      const response = await fetch("/newapi/AppServerCall/AddCustomer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Something went wrong");

      const result = await response.json();
      alert("Customer Added Successfully ✅");
      console.log("Response:", result);

      navigate("/customer");
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to Add Customer ❌");
    }
  };

  // ---------------- RENDER ----------------
  const fieldStyle = { padding: "8px", fontSize: "14px" };
  const labelStyle = { padding: "6px 0", fontWeight: "500" };

  return (
    <DashboardLayout>
      <Container fluid style={{ fontSize: "14px" }}>
        <Row>
          <Col md="12">
            <Card className="shadow border-0 w-100 my-3 p-3">
              <p>
                <FaArrowCircleLeft
                  onClick={handleBack}
                  className="m-3"
                  size={24}
                  style={{ cursor: "pointer" }}
                />
              </p>
              <div className="col mt-3">
                <Form onSubmit={handleSubmit}>

                  {/* Name & Email */}
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Name</Label>
                        <Input
                          name="Name"
                          value={formData.Name}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="Name"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Email</Label>
                        <Input
                          name="Email"
                          value={formData.Email}
                          onChange={handleChange}
                          style={fieldStyle}
                          type="email"
                          placeholder="Email Address"
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  {/* Age & Contact */}
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Age</Label>
                        <Input
                          name="Age"
                          value={formData.Age}
                          onChange={handleChange}
                          style={fieldStyle}
                          type="number"
                          placeholder="Age"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Contact</Label>
                        <Input
                          name="Contact"
                          value={formData.Contact}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="Phone Number"
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  {/* Address & Area */}
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Address</Label>
                        <Input
                          name="Address"
                          value={formData.Address}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="Address"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Area</Label>
                        <Input
                          name="Area"
                          value={formData.Area}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="Area"
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  {/* District & City */}
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>District</Label>
                        <Input
                          name="District"
                          value={formData.District}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="District"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>City</Label>
                        <Input
                          name="City"
                          value={formData.City}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="City"
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  {/* State & Country */}
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>State</Label>
                        <Input
                          name="State"
                          value={formData.State}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="State"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Country</Label>
                        <Input
                          name="Country"
                          value={formData.Country}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="Country"
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  {/* Pin Code & DOB */}
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Pin Code</Label>
                        <Input
                          name="Pincode"
                          value={formData.Pincode}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="Pin Code"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Date of Birth</Label>
                        <Input
                          name="DOB"
                          value={formData.DOB}
                          onChange={handleChange}
                          style={fieldStyle}
                          type="date"
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  {/* Gender & Qualification */}
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Gender</Label>
                        <Input
                          name="Gender"
                          value={formData.Gender}
                          onChange={handleChange}
                          style={fieldStyle}
                          type="select"
                        >
                          <option value="">-- Select Gender --</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Qualification</Label>
                        <Input
                          name="Qualification"
                          value={formData.Qualification}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="Qualification"
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  {/* Document Name & Number */}
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Document Name</Label>
                        <Input
                          name="DocumentName"
                          value={formData.DocumentName}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="Document Name"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Document Number</Label>
                        <Input
                          name="DocumentNumber"
                          value={formData.DocumentNumber}
                          onChange={handleChange}
                          style={fieldStyle}
                          placeholder="Document Number"
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  {/* Customer Type */}
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label style={labelStyle}>Customer Type</Label>
                        <Input
                          name="CustomerType"
                          value={formData.CustomerType}
                          onChange={handleChange}
                          style={fieldStyle}
                          type="select"
                        >
                          <option value="Individual">Individual</option>
                          <option value="Organization">Organization</option>
                        </Input>
                      </FormGroup>
                    </Col>
                  </Row>

                  {/* Organization Fields */}
                  {formData.CustomerType === "Organization" && (
                    <>
                      <Row>
                        <Col md="6">
                          <FormGroup>
                            <Label style={labelStyle}>Organization Name</Label>
                            <Input
                              name="OrgName"
                              value={formData.OrgName}
                              onChange={handleChange}
                              style={fieldStyle}
                              placeholder="Organization Name"
                            />
                          </FormGroup>
                        </Col>
                        <Col md="6">
                          <FormGroup>
                            <Label style={labelStyle}>Organization Address</Label>
                            <Input
                              name="OrgAdd"
                              value={formData.OrgAdd}
                              onChange={handleChange}
                              style={fieldStyle}
                              placeholder="Organization Address"
                            />
                          </FormGroup>
                        </Col>
                      </Row>
                      <Row>
                        <Col md="6">
                          <FormGroup>
                            <Label style={labelStyle}>GST Number</Label>
                            <Input
                              name="GSTNumber"
                              value={formData.GSTNumber}
                              onChange={handleChange}
                              style={fieldStyle}
                              placeholder="GST Number"
                            />
                          </FormGroup>
                        </Col>
                      </Row>
                    </>
                  )}

                
                  {/* Submit */}
                  <Button className="m-2" color="primary" type="submit">
                    Submit
                  </Button>

                </Form>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </DashboardLayout>
  );
};

export default AddCustomer;

