import { useState } from "react";
import { Button } from "react-bootstrap";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

//Card Component
const Card = ({ title, value, subtitle, color, symbol }) => {
  return (
    <div className="col-md-3 mb-4">
      <div className="card shadow-sm border-0 rounded-4">
        {/* Top Section */}
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <h3 className={`fw-bold text-${color}`}>{value}</h3>
            <p className="mb-0">{title}</p>
          </div>

          {/* Symbol instead of icon */}
          <div style={{ fontSize: "30px" }}>{symbol}</div>
        </div>

        {/* Bottom Strip */}
        <div
          className={`card-footer bg-${color} text-white rounded-bottom-4 d-flex justify-content-between`}
        >
          <span>{subtitle}</span>
          <span>↗</span>
        </div>
      </div>
    </div>
  );
};
export default function SpecificCheck() {
  const [Total, setTotal] = useState([]);
  const [Total1, setTotal1] = useState([]);
  const [inputRid, setInputValue] = useState("");

  let handala1 = (e) => {
    setInputValue(e.target.value);
  };
  // return total amount
  let TotalRdAmt = () => {
    axios
      .get(`http://localhost:3000/ReturnCustomerAmount/${inputRid}`)
      .then((res) => {
        console.log(res.data);
        setTotal(res.data);
        setTotal1(res.data.data);
      });
  };

  return (
    <>
      <div className="d-flex gap-2">
        <h6>Please Enter only Rid</h6>
        <input type="text" value={inputRid} onChange={handala1} />
      </div>
      <br />
      {/*...Identification...*/}

      {/*...Button...*/}
      <div className="d-flex gap-2">
        <Button
          variant="primary"
          onClick={TotalRdAmt}
          style={{ marginRight: "130px" }}
        >
          RACforSC
        </Button>
      </div>
      {/*...Card...*/}
      <div className="container mt-4">
        <div className="row">
          <Card
            title="Customer Name"
            value={Total.name}
            subtitle="100%"
            color="danger"
            symbol="👤"
          />

          <Card
            title="Customer Account Number"
            value={Total.acno}
            subtitle="100%"
            color="dark"
            symbol="🏦"
          />
          <Card
            title="Customer Rid"
            value={Total.rid}
            subtitle="100%"
            color="primary"
            symbol="🆔"
          />
          <Card
            title="Total Entries"
            value={Total.totalEntries}
            subtitle="100%"
            color="success"
            symbol="📊"
          />
          <Card
            title="Total Rd Amount"
            value={Total.totalRdamt}
            subtitle="100%"
            color="info"
            symbol="💰"
          />
          <Card
            title="interest"
            value={Total.interest}
            subtitle="100%"
            color="success"
            symbol="💰 📈"
          />
          <Card
            title="deduction"
            value={Total.deduction}
            subtitle="100%"
            color="secondary"
            symbol="💰 📉"
          />
          <Card
            title="Total Final Amount"
            value={Total.finalAmount}
            subtitle="100%"
            color="warning"
            symbol="💰"
          />
        </div>
      </div>

      {/*...Table...*/}

      <div>
        <table className="table table-info">
          <thead>
            <tr>
              <th scope="col">RID</th>
              <th scope="col">Customer Name</th>
              <th scope="col">Account Number</th>
              <th scope="col">Rd_Amount</th>
              <th scope="col">Rd_Date</th>
            </tr>
          </thead>
          <tbody>
            {Total1.map((item2) => {
              return (
                <tr key={item2.rid}>
                  <td>{item2.rid}</td>
                  <td>{item2.name}</td>
                  <td>{item2.acno}</td>
                  <td>{item2.rdamt}</td>

                  <td>{item2.rddate}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
