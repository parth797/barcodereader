




import React, { useEffect, useState } from "react";
import {
  Table,
  Card,
  CardHeader,
  CardBody,
  Container,
  Button,
  Input
} from "reactstrap";
import { CiEdit } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import axios from "axios";




const Tag = () => {
  const navigate = useNavigate();
  const [customerData, setCustomerData] = useState([]);
  const [search, setSearch] = useState("");
  const [custId, setCustId] = useState(0);
const [productId, setProductId] = useState(0);
const [subProductId, setSubProductId] = useState(0);
  

  const handleClick = () => {
    navigate("/addTag");
  };

  // ---------------- FETCH DATA ----------------
 useEffect(() => {
    const fetchCustomerEPC = async () => {
      try {
        // SessionStorage params
        const imei = sessionStorage.getItem("IMEI");
        const email = sessionStorage.getItem("Email");
        const password = sessionStorage.getItem("Password");
        const token = sessionStorage.getItem("Token") ;
        const siteId = sessionStorage.getItem("SiteId") ;

        // Axios POST request
        const response = await axios.post(
          '/newapi/AppServerCall/GetCustomerItemEPCCount',
          null, // no body
          {
            params: {
              imei: imei,
              emailID: email,
              password: password,
              token: token,
              siteId: siteId,
              CustID: custId,
              SubProductID: productId,
              ProductID: subProductId,
            }
          }
        );

        // Server return check
        if (response.data?.Data?.CustReportList) {
          console.log("Customer EPC List:", response.data.Data.CustReportList);
          setCustomerData(response.data.Data.CustReportList);
        } else {
          console.warn("No EPC data found");
        }
      } catch (error) {
        console.error("Error fetching EPC count:", error);
      }
    };

    fetchCustomerEPC();
  }, []);

  return (
    <Container style={{ fontSize: "14px" }}>
      <Card className="shadow my-3">
        <CardHeader className="border-0 d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <Input
              placeholder="Search here"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button color="success" className="ms-2" type="button">
              Search
            </Button>
          </div>
          <Button className="m-2" color="primary" type="button" onClick={handleClick}>
            Add Tag
          </Button>
        </CardHeader>
        <CardBody>
          <Table className="align-items-center" responsive>
            <thead className="thead-light">
              <tr>
                <th>Customer Name</th>
                <th>Product</th>
                <th>Sub Product</th>
                <th>EPC Count</th>
                {/* <th>Status</th> */}
              </tr>
            </thead>
            <tbody>
              {customerData
                .filter(item => item.CustName.toLowerCase().includes(search.toLowerCase()))
                .map((item, index) => (
                  <tr key={index}>
                    <td>{item.CustName}</td>
                    <td>{item.ItemName}</td>
                    <td>{item.SubProductName}</td>
                    <td>{item.EPCCount}</td>
                    {/* <td><CiEdit size={24} /></td> */}
                  </tr>
                ))}
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </Container>
  );
};

export default Tag;
