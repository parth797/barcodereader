// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { Container } from 'react-bootstrap';

// function VehicleTable() {
//   const [vehicleData, setVehicleData] = useState([]);

//   useEffect(() => {
//     const fetchVehicleData = async () => {
//       try {
//         const imei = sessionStorage.getItem('IMEI');
//         const emailID = sessionStorage.getItem('Email');
//         const password = sessionStorage.getItem('Password');
//         const token = sessionStorage.getItem('Token');
//         const siteId = sessionStorage.getItem('SiteId');

//         const response = await axios.post('/newapi/AppServerCall/GetVehicleCountReportBySiteID', {
//           imei,
//           emailID,
//           password,
//           token,
//           siteId,
//         });

//         console.log('Vehicle Count API response:', response.data);

//         if (response.data?.Data?.VehicleCountlist) {
//           setVehicleData(response.data.Data.VehicleCountlist);
//         }
//       } catch (error) {
//         console.error('Error fetching vehicle data:', error);
//       }
//     };

//     fetchVehicleData();
//   }, []);

//   return (
//     <Container>
     
//       {/* <h5>Vehicle Count Report</h5> */}
//       {vehicleData.length > 0 ? (
//         <table className="table table-striped" style={{ width: '100%' }}>
//           <thead>
//             <tr>
//               <th style={{ fontSize: '14px' }}>Enter Bike Count</th>
//               <th style={{ fontSize: '14px' }}>Leave Bike Count</th>
//               <th style={{ fontSize: '14px' }}>Stack Bike Count</th>
          
//               <th style={{ fontSize: '14px' }}>Enter Car Count</th>
//               <th style={{ fontSize: '14px' }}>Leave Car Count</th>
//               <th style={{ fontSize: '14px' }}>Stack Car Count</th>
           
//               <th style={{ fontSize: '14px' }}>Available Bike Count</th>
//               <th style={{ fontSize: '14px' }}>Available Car Count</th>
//               <th style={{ fontSize: '14px' }}>Capacity Count</th>
//             </tr>
//           </thead>
//           <tbody>
//             {vehicleData.map((vehicle, index) => (
//               <tr key={index}>
//                 <td style={{ fontSize: '12px' }}>{vehicle.enterBikeCount ?? 0}</td>
//                 <td style={{ fontSize: '12px' }}>{vehicle.leaveBikeCount ?? 0}</td>
//                 <td style={{ fontSize: '12px' }}>{vehicle.StackBikeCount ?? 0}</td>
         
//                 <td style={{ fontSize: '12px' }}>{vehicle.enterCarCount ?? 0}</td>
//                 <td style={{ fontSize: '12px' }}>{vehicle.leaveCarCount ?? 0}</td>
//                 <td style={{ fontSize: '12px' }}>{vehicle.StackCarCount ?? 0}</td>
             
//                 <td style={{ fontSize: '12px' }}>{vehicle.AvailableBikeCount ?? 0}</td>
//                 <td style={{ fontSize: '12px' }}>{vehicle.AvailableCarCount ?? 0}</td>
//                 <td style={{ fontSize: '12px' }}>{vehicle.Capacity ?? 0}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       ) : (
//         <p>No vehicle data available.</p>
//       )}
//     </Container>
//   );
// }

// export default VehicleTable;





import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container } from 'react-bootstrap';

function VehicleTable() {
  const [vehicleData, setVehicleData] = useState([]);

  useEffect(() => {
    const fetchVehicleData = async () => {
      try {
        const imei = sessionStorage.getItem('IMEI');
        const emailID = sessionStorage.getItem('Email');
        const password = sessionStorage.getItem('Password');
        const token = sessionStorage.getItem('Token');
        const siteId = sessionStorage.getItem('SiteId');

        // const response = await axios.post('/newapi/AppServerCall/GetVehicleCountReportBySiteID', {
          const response = await axios.post('/newapi/AppServerCall/GetVehicleCountTotalDataBySiteID', {
          imei,
          emailID,
          password,
          token,
          siteId,
        });

        console.log('Vehicle Count API response:', response.data);

        if (response.data?.Data?.VehicleCountlist) {
          setVehicleData(response.data.Data.VehicleCountlist);
        }
      } catch (error) {
        console.error('Error fetching vehicle data:', error);
      }
    };

    fetchVehicleData();
  }, []);

  return (
    <Container>
        <br></br>
           {/* <h6 style={{fontWeight:'bold'}}>Vehicle Count Report</h6>
           <br></br> */}
      {vehicleData.length > 0 ? (
        // <table className="table" style={{ width: '100%' }}>
        //   <thead>
        //     <tr>
        //       <th style={{ fontSize: '14px' }}>Camera Name</th>
        //       <th style={{ fontSize: '14px' }}>Vehicle Type</th>
        //       <th style={{ fontSize: '14px' }}>In Count</th>
        //       <th style={{ fontSize: '14px' }}>Out Count</th>
        //       <th style={{ fontSize: '14px' }}>Stack Count</th>
        //       <th style={{ fontSize: '14px' }}>Available Count</th>
        //       <th style={{ fontSize: '14px' }}>Capacity Count</th>
        //     </tr>
        //   </thead>
        //   <tbody>
        //     {vehicleData.map((vehicle, index) => (
        //       <React.Fragment key={index}>
        //         {/* Two-Wheeler Row */}
        //         <tr>
        //           {index === 0 && (
        //             <td rowSpan="2" style={{ fontSize: '12px', verticalAlign: 'middle' }}>
        //               {vehicle.CameraName}
        //             </td>
        //           )}
        //           <td style={{ fontSize: '12px' }}>Two-Wheeler</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.enterBikeCount ?? 0}</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.leaveBikeCount ?? 0}</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.StackBikeCount ?? 0}</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.AvailableBikeCount ?? 0}</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.Capacity ?? 0}</td>
        //         </tr>
        //         {/* Four-Wheeler Row */}
        //         <tr>
        //           <td style={{ fontSize: '12px' }}>Four-Wheeler</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.enterCarCount ?? 0}</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.leaveCarCount ?? 0}</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.StackCarCount ?? 0}</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.AvailableCarCount ?? 0}</td>
        //           <td style={{ fontSize: '12px' }}>{vehicle.Capacity ?? 0}</td>
        //         </tr>
        //       </React.Fragment>
        //     ))}
        //   </tbody>
        // </table>
        
        <table className="table" style={{ width: '100%' }}>
  <thead>
    <tr>
      <th style={{ fontSize: '14px' }}>Camera Name</th>
      <th style={{ fontSize: '14px' }}>Vehicle Type</th>
      <th style={{ fontSize: '14px' }}>In Count</th>
      <th style={{ fontSize: '14px' }}>Out Count</th>
      <th style={{ fontSize: '14px' }}>Stack Count</th>
      <th style={{ fontSize: '14px' }}>Capacity Count</th>
      <th style={{ fontSize: '14px' }}>Available Count</th>
    </tr>
  </thead>
  <tbody>
    {vehicleData.map((vehicle, index) => (
      <tr key={index}>
        <td style={{ fontSize: '12px' }}>
          {vehicle.CameraName || 'N/A'}
        </td>
        <td style={{ fontSize: '12px' }}>
          {vehicle.VehType || 'N/A'}
        </td>
        {vehicle.VehType === '2 Wheeler' ? (
          <>
            <td style={{ fontSize: '12px' }}>
              {vehicle.enterBikeCount ?? 0}
            </td>
            <td style={{ fontSize: '12px' }}>
              {vehicle.leaveBikeCount ?? 0}
            </td>
            <td style={{ fontSize: '12px' }}>
              {vehicle.StackBikeCount ?? 0}
            </td>
            <td style={{ fontSize: '12px' }}>
              {vehicle.Capacity ?? 0}
            </td>
            <td style={{ fontSize: '12px', fontWeight: 'bold' }}>
              {vehicle.AvailableBikeCount ?? 0}
            </td>
          </>
        ) : vehicle.VehType === '4 Wheeler' ? (
          <>
            <td style={{ fontSize: '12px' }}>
              {vehicle.enterCarCount ?? 0}
            </td>
            <td style={{ fontSize: '12px' }}>
              {vehicle.leaveCarCount ?? 0}
            </td>
            <td style={{ fontSize: '12px' }}>
              {vehicle.StackCarCount ?? 0}
            </td>
            <td style={{ fontSize: '12px' }}>
              {vehicle.Capacity ?? 0}
            </td>
            <td style={{ fontSize: '12px', fontWeight: 'bold' }}>
              {vehicle.AvailableCarCount ?? 0}
            </td>
          </>
        ) : (
          <>
            <td style={{ fontSize: '12px' }}>N/A</td>
            <td style={{ fontSize: '12px' }}>N/A</td>
            <td style={{ fontSize: '12px' }}>N/A</td>
            <td style={{ fontSize: '12px' }}>N/A</td>
            <td style={{ fontSize: '12px', fontWeight: 'bold' }}>N/A</td>
          </>
        )}
      </tr>
    ))}
  </tbody>
</table>
      ) : (
        <h6 style={{fontWeight:'bold'}}>No vehicle count camera available.</h6>
      )}
      <br></br>
    </Container>
  );
}

export default VehicleTable;
