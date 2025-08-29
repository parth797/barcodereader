
import React, { useState, useEffect } from "react";
// reactstrap components
import {
  Media,
  Table,
  CardHeader,
  CardBody,
  Button,
  Input,
  Container
} from "reactstrap";
import { CiEdit } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ViewCustomer = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch customer data from API
  useEffect(() => {
    const fetchCustomerData = async () => {
      try {
        setLoading(true);
        setErrorMessage("");
        
        // Get stored user data from sessionStorage
        const email = sessionStorage.getItem('Email');
        const password = sessionStorage.getItem('Password');
        const imei = sessionStorage.getItem('IMEI');
        const token = sessionStorage.getItem('Token');
        const siteId = sessionStorage.getItem('SiteId');

        console.log('API Parameters:', { email, password, imei, token, siteId });

        // Check if we have all required parameters
        if (!email || !password || !imei || !token || !siteId) {
          setErrorMessage("Missing authentication parameters. Please login again.");
          setLoading(false);
          return;
        }

        // Make API call to get customer list - using POST method as in your login example
        const response = await axios.post('/newapi/AppServerCall/GetCustomerList', null, {
          params: {
            imei: imei,
            emailID: email,
            password: password,
            token: token,
            siteId: siteId
          }
        });

        console.log('Customer API response:', response.data);

        if (response.data?.ShResult === 100 && response.data?.Data?.CustomerList) {
          setCustomers(response.data.Data.CustomerList);
          setFilteredCustomers(response.data.Data.CustomerList);
        } else {
          setErrorMessage(response.data?.Message || 'No customer data found');
          console.log('API Error:', response.data?.Message);
        }
      } catch (error) {
        console.error('Error fetching customer data:', error);
        setErrorMessage('Failed to fetch customer data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerData();
  }, []);

  // Handle search functionality
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredCustomers(customers);
    } else {
      const filtered = customers.filter(customer =>
        customer.Name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.SerialNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.Contact?.includes(searchTerm) ||
        customer.Email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCustomers(filtered);
    }
  }, [searchTerm, customers]);

  const handleSearch = () => {
    // Search is handled in the useEffect above
  };

  const handleClick = () => {
    navigate("/addCustomer");
  };

  if (loading) {
    return (
      <Container>
        <div className="text-center" style={{ padding: '2rem' }}>
          <p>Loading customer data...</p>
        </div>
      </Container>
    );
  }

  return (
    <>
      <Container>
        <CardHeader
          className="border-0 d-flex justify-content-between align-items-center"
          style={{ fontSize: "14px" }}
        >
          <div className="d-flex align-items-center">
            <Input 
              placeholder="Search here" 
              type="text" 
              style={{ fontSize: "14px" }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button 
              color="success" 
              type="button" 
              style={{ fontSize: "14px", marginLeft: "8px" }}
              onClick={handleSearch}
            >
              Search
            </Button>
          </div>

          <Button
            className="m-2"
            color="primary"
            type="button"
            onClick={handleClick}
            style={{ fontSize: "14px" }}
          >
            Add Customer
          </Button>
        </CardHeader>

        {errorMessage && (
          <div className="alert alert-danger" role="alert">
            {errorMessage}
          </div>
        )}

        <CardBody style={{ fontSize: "14px" }}>
          <Table className="align-items-center" responsive>
            <thead className="thead-light">
              <tr>
                <th scope="col" style={{ fontSize: "14px" }}>Sr.No</th>
                <th scope="col" style={{ fontSize: "14px" }}>Customer Name</th>
                <th scope="col" style={{ fontSize: "14px" }}>Email</th>
                <th scope="col" style={{ fontSize: "14px" }}>Contact</th>
                <th scope="col" style={{ fontSize: "14px" }}>Address</th>
                <th scope="col" style={{ fontSize: "14px" }}>Status</th>
                {/* <th scope="col" style={{ fontSize: "14px" }}>Action</th> */}
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer, index) => (
                  <tr key={customer.ID || index}>
                    <td style={{ fontSize: "14px" }}>{customer.SerialNumber || "N/A"}</td>
                    <td scope="row">
                      <Media className="align-items-center">
                        <Media>
                          <span className="mb-0 text-sm" style={{ fontSize: "14px" }}>
                            {customer.Name || "N/A"}
                          </span>
                        </Media>
                      </Media>
                    </td>
                    <td style={{ fontSize: "14px" }}>{customer.Email || "N/A"}</td>
                    <td style={{ fontSize: "14px" }}>{customer.Contact || "N/A"}</td>
                    <td style={{ fontSize: "14px" }}>
                      {customer.Address ? `${customer.Address}, ${customer.City}, ${customer.State}` : "N/A"}
                    </td>
                    <td style={{ fontSize: "14px" }}>
                      {customer.Status ? "Active" : "Inactive"}
                    </td>
                    {/* <td>
                      <CiEdit size={20} style={{ cursor: "pointer" }} />
                    </td> */}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center" style={{ fontSize: "14px" }}>
                    {errorMessage ? "Error loading customers" : "No customers found"}
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </CardBody>
      </Container>
    </>
  );
};

export default ViewCustomer;