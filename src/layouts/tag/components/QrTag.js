// import {
//   Button,
//   Card,
//   CardHeader,
//   CardBody,
//   Table,
//   Input,
//   Container,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   ModalFooter,
// } from "reactstrap";

// import React, { useState, useEffect } from "react";
// import { QrReader } from "react-qr-reader";
// import { MdDelete } from "react-icons/md";
// import { FaArrowCircleLeft } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import axios from "axios";

// const QrPage = () => {
//   const [scanResult, setScanResult] = useState("");
//   const [openScanner, setOpenScanner] = useState(false);
//   const [showCancelModal, setShowCancelModal] = useState(false);
//   const [dataList, setDataList] = useState([]);
//   const [error, setError] = useState("");
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [selectedSubProduct, setSelectedSubProduct] = useState(null);
//   const [serialNumber, setSerialNumber] = useState("");
//   const [customerName, setCustomerName] = useState("");
//   const [customerId, setCustomerId] = useState("");
//   const [loadingSave, setLoadingSave] = useState(false);
  
//   const navigate = useNavigate();

//   useEffect(() => {
//     // load selected details from sessionStorage
//     const prod = sessionStorage.getItem("selectedProduct");
//     const subProd = sessionStorage.getItem("selectedSubProduct");
//     const serial = sessionStorage.getItem("serialNumber");
//     const customer = sessionStorage.getItem("customerName");
//     const customerID = sessionStorage.getItem("customerId");

//     if (prod) setSelectedProduct(JSON.parse(prod));
//     if (subProd) setSelectedSubProduct(JSON.parse(subProd));
//     if (serial) setSerialNumber(serial);
//     if (customer) setCustomerName(customer);
//     if (customerID) setCustomerId(customerID);
//   }, []);

//   const handleBack = () => navigate("/addTag");
//   const handleCancel = () => {
//     setShowCancelModal(false);
//     navigate("/tag");
//   };

//   const handleScan = (data) => {
//     if (data) {
//       setScanResult(data);
//       setOpenScanner(false);
//     }
//   };

//   const handleError = (err) => console.error(err);

//   const handleAdd = () => {
//     if (!scanResult.trim()) {
//       setError("Please enter data before adding!");
//       return;
//     }
//     const newEntry = { tagNo: scanResult };
//     setDataList([...dataList, newEntry]);
//     setScanResult("");
//     setError("");
//   };

//   const handleDelete = (index) => {
//     const updatedList = dataList.filter((_, i) => i !== index);
//     setDataList(updatedList);
//   };

//   //  const handleSave = async () => {
//   //   if (!selectedProduct || !selectedSubProduct || !serialNumber || !customerName || !customerID) {
//   //     setError("Missing required details. Please go back and select all fields.");
//   //     return;
//   //   }
//   //   if (dataList.length === 0) {
//   //     setError("No tags to save.");
//   //     return;
//   //   }

//   //   setLoadingSave(true);
//   //   setError("");

//   //   const imei = sessionStorage.getItem("IMEI");
//   //   const emailID = sessionStorage.getItem("Email");
//   //   const password = sessionStorage.getItem("Password");
//   //   const token = sessionStorage.getItem("Token");
//   //   const siteId = sessionStorage.getItem("SiteId");

//   //   try {
//   //     for (const tag of dataList) {
//   //       const url = `/newapi/AppServerCall/AddTag`; // your endpoint

//   //       // POST body
//   //       const body = {
//   //         imei,
//   //         emailID,
//   //         password,
//   //         token,
//   //         siteId,
//   //         CustomerID: customerID,
//   //         ProductID: selectedProduct.ID,
//   //         SubProductID: selectedSubProduct.SubProductID,
//   //         EPC: tag.tagNo,
//   //         Description: "testing all tags",
//   //       };

//   //       const response = await axios.post(url, body);
//   //       console.log("Tag saved:", tag.tagNo, response.data);
//   //     }

//   //     alert("All tags saved successfully!");
//   //     setDataList([]);
//   //     navigate("/tag");
//   //   } catch (err) {
//   //     console.error("Error saving tags:", err);
//   //     setError("Failed to save tags. Please try again.");
//   //   } finally {
//   //     setLoadingSave(false);
//   //   }
//   // };

//   const handleSave = async () => {
//     if (!selectedProduct || !selectedSubProduct || !serialNumber || !customerName || !customerId) {
//       setError("Missing required details. Please go back and select all fields.");
//       return;
//     }

//     if (dataList.length === 0) {
//       setError("No tags to save.");
//       return;
//     }

//     setLoadingSave(true);
//     setError("");

//     const imei = sessionStorage.getItem("IMEI");
//     const emailID = sessionStorage.getItem("Email");
//     const password = sessionStorage.getItem("Password");
//     const token = sessionStorage.getItem("Token");
//     const siteId = sessionStorage.getItem("SiteId");

//     try {
//       for (const tag of dataList) {
//         const url = `/newapi/AppServerCall/AddTag`;

//         const body = {
//           imei,
//           emailID,
//           password,
//           token,
//           siteId,
//           CustomerID: customerId, // ✅ use state variable customerId here
//           ProductID: selectedProduct.ID,
//           SubProductID: selectedSubProduct.SubProductID,
//           EPC: tag.tagNo,
//           Description: "testing all tags",
//         };

//         const response = await axios.post(url, body);
//         console.log("Tag saved:", tag.tagNo, response.data);
//       }

//       alert("All tags saved successfully!");
//       setDataList([]);
//       navigate("/tag");
//     } catch (err) {
//       console.error("Error saving tags:", err);
//       setError("Failed to save tags. Please try again.");
//     } finally {
//       setLoadingSave(false);
//     }
//   };



//   return (
//     <DashboardLayout>
//       <Container fluid className="my-3" style={{ fontSize: "14px" }}>
//         <Card className="shadow my-3">
//           <CardHeader className="d-flex align-items-center">
//             <FaArrowCircleLeft
//               onClick={handleBack}
//               size={24}
//               style={{ cursor: "pointer", marginRight: "10px" }}
//             />
//             <h5 className="mb-0">QR Tag Page</h5>
//           </CardHeader>

//           <CardBody>
//             {/* Selected Details */}
//             <Card className="mb-3 p-3 bg-light">
//               <p>
//                 <strong>Product:</strong> {selectedProduct?.ProductName || "-"}
//               </p>
//               <p>
//                 <strong>Sub-Product:</strong> {selectedSubProduct?.SubProductType || "-"}
//               </p>
//               <p>
//                 <strong>Serial Number:</strong> {serialNumber || "-"}
//               </p>
//               <p>
//                 <strong>Customer Name:</strong> {customerName || "-"}
//               </p>
//             </Card>

//             {/* Scan / Add */}
//             <div className="d-flex gap-2 mb-3">
//               <Input
//                 placeholder="Enter Tag / Scan QR"
//                 value={scanResult}
//                 onChange={(e) => setScanResult(e.target.value)}
//               />
//               {error && <div className="text-danger">{error}</div>}
//               <Button color="success" onClick={() => setOpenScanner(true)}>
//                 QR
//               </Button>
//               <Button color="primary" onClick={handleAdd}>
//                 Add
//               </Button>
//             </div>

            
//             {openScanner && (
//               <div
//                 style={{
//                   width: "100%", // full width of parent
//                   maxWidth: "400px", // max width for larger screens
//                   margin: "0 auto", // center on screen
//                   padding: "10px",
//                   boxSizing: "border-box",
//                 }}
//               >
//                 <QrReader
//                   delay={300}
//                   onError={handleError}
//                   onScan={handleScan}
//                   style={{ width: "100%" }} // responsive width
//                    constraints={{ facingMode: "environment" }} // back camera
//                 />
//                 <Button
//                   color="danger"
//                   onClick={() => setOpenScanner(false)}
//                   className="mt-2 w-100" // full width button
//                 >
//                   Close
//                 </Button>
//               </div>
//             )}

//             {/* Data Table */}
//             <Table responsive className="mt-3">
//               <thead>
//                 <tr>
//                   <th>No</th>
//                   <th>Tag No</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
// <tbody>
//   {dataList.map((item, index) => {
//     // current tag आधीच दिसलाय का ते check करतो
//     const firstIndex = dataList.findIndex((t) => t.tagNo === item.tagNo);
//     const isDuplicate = firstIndex !== index; // पहिला occurrence सोडून बाकी सगळे true होतील

//     return (
//       <tr
//         key={index}
//         style={{
//           backgroundColor: isDuplicate ? "yellow" : "white", // फक्त duplicate rows highlight
//         }}
//       >
//         <td>{index + 1}</td>
//         <td style={{ color: isDuplicate ? "red" : "black" }}>{item.tagNo}</td>
//         <td>
//           <MdDelete
//             size={24}
//             color="red"
//             style={{ cursor: "pointer" }}
//             onClick={() => handleDelete(index)}
//           />
//         </td>
//       </tr>
//     );
//   })}
// </tbody>



//             </Table>

//             <div className="d-flex justify-content-end gap-2 mt-3">
//               <Button color="success" onClick={handleSave} disabled={loadingSave}>
//                 {loadingSave ? "Saving..." : "Save"}
//               </Button>
//               <Button color="danger" onClick={() => setShowCancelModal(true)}>
//                 Cancel
//               </Button>
//             </div>
//           </CardBody>
//         </Card>

//         {/* Cancel Modal */}
//         <Modal isOpen={showCancelModal} toggle={() => setShowCancelModal(false)}>
//           <ModalHeader toggle={() => setShowCancelModal(false)}>Confirm Cancel</ModalHeader>
//           <ModalBody>Are you sure you want to cancel?</ModalBody>
//           <ModalFooter>
//             <Button color="danger" onClick={handleCancel}>
//               Yes
//             </Button>
//             <Button color="secondary" onClick={() => setShowCancelModal(false)}>
//               No
//             </Button>
//           </ModalFooter>
//         </Modal>
//       </Container>
//     </DashboardLayout>
//   );
// };

// export default QrPage;






// BarcodeScanner.js
// import React, { useEffect, useRef, useState } from 'react';
// import { BrowserMultiFormatReader } from '@zxing/browser';

// const QrPage = () => {
//   const videoRef = useRef(null);
//   const [result, setResult] = useState('No result yet');
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const codeReader = new BrowserMultiFormatReader();

//     // Start camera and scan for barcodes
//     codeReader.decodeFromVideoDevice(null, videoRef.current, (res, err) => {
//       if (res) {
//         setResult(res.getText());
//       }

//       if (err && !(err.name === 'NotFoundException')) {
//         setError(err.message || 'Unknown error');
//       }
//     });

//     return () => {
//       codeReader.reset(); // Stop camera when component unmounts
//     };
//   }, []);

//   return (
//     <div style={{ textAlign: 'center', padding: '20px' }}>
//       <h2>Barcode / QR Code Scanner</h2>
//       <video ref={videoRef} style={{ width: '100%', maxWidth: '500px' }} />

//       <div style={{ marginTop: '20px' }}>
//         <strong>Scanned Result:</strong>
//         <p style={{ fontSize: '18px' }}>{result}</p>
//         {error && <p style={{ color: 'red' }}>Error: {error}</p>}
//       </div>
//     </div>
//   );
// };

// export default QrPage;


import React, { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader, BarcodeFormat } from '@zxing/browser';

const QrPage = () => {
  const videoRef = useRef(null);
  const codeReaderRef = useRef(null);
  const [result, setResult] = useState('No result yet');
  const [error, setError] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);

  useEffect(() => {
    codeReaderRef.current = new BrowserMultiFormatReader();
    return () => {
      if (codeReaderRef.current) codeReaderRef.current.reset();
      stopVideoStream();
    };
  }, []);

  // Step 1: Request permission
  const requestPermission = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('Camera not supported on this device/browser.');
      return;
    }

    try {
      // Request back/rear camera permission
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });

      stopVideoStream(stream); // Just to request permission
      setPermissionGranted(true);
      setError(null);
    } catch (err) {
      setError('Camera permission denied.');
    }
  };

  // Step 2: Start scanning with back camera
  const startScan = async () => {
    if (!permissionGranted) {
      setError('Please allow camera permission first.');
      return;
    }
    if (!videoRef.current || scanning) return;

    setError(null);
    setScanning(true);

    try {
      await codeReaderRef.current.decodeFromVideoDevice(
        undefined,
        videoRef.current,
        (res, err) => {
          if (res) {
            setResult(res.getText());
            stopScan(); // Stop after first successful scan
          }
          if (err && err.name !== 'NotFoundException') {
            setError(err.message || 'Unknown error');
          }
        },
        {
          formats: [
            BarcodeFormat.QR_CODE,
            BarcodeFormat.CODE_128,
            BarcodeFormat.EAN_13,
            BarcodeFormat.UPC_A,
          ],
          videoConstraints: {
            facingMode: 'environment', // Back camera
          },
        }
      );
    } catch (err) {
      setError('Failed to start scanner.');
      setScanning(false);
    }
  };

  const stopScan = () => {
    if (codeReaderRef.current) {
      codeReaderRef.current.reset();
    }
    stopVideoStream();
    setScanning(false);
  };

  const stopVideoStream = (stream) => {
    const s = stream || (videoRef.current && videoRef.current.srcObject);
    if (s) {
      const tracks = s.getTracks();
      tracks.forEach(track => track.stop());
      if (videoRef.current) videoRef.current.srcObject = null;
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2>Back Camera QR / Barcode Scanner</h2>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: '100%',
          maxWidth: '500px',
          height: '300px',
          backgroundColor: '#000',
        }}
      />

      <div style={{ marginTop: '20px' }}>
        <strong>Scanned Result:</strong>
        <p>{result}</p>
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      </div>

      <div style={{ marginTop: '20px' }}>
        {!permissionGranted && (
          <button onClick={requestPermission}>
            Allow Camera Permission
          </button>
        )}

        {permissionGranted && (
          <>
            <button onClick={startScan} disabled={scanning}>
              {scanning ? 'Scanning...' : 'Start Scan'}
            </button>
            <button onClick={stopScan} disabled={!scanning} style={{ marginLeft: '10px' }}>
              Stop Scan
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default QrPage;

















