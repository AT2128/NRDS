import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import axios from "axios";
import { useState, useEffect } from "react";

// ✅ Card Component
const Card = ({ title, value, subtitle, color, symbol }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <h3 className={`fw-bold text-${color}`}>{value}</h3>
            <p className="mb-0">{title}</p>
          </div>

          <div style={{ fontSize: "30px" }}>{symbol}</div>
        </div>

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

export default function Deposit_Amount() {
  const [inputRid, setInputValue] = useState("");

  let handala1 = (e) => {
    setInputValue(e.target.value);
  };
  // <h6>Customer PassBook Details Check</h6>
  const [data3, setData2] = useState([]);
  let pass2 = () => {
    alert(inputRid);
    axios
      .get(`http://localhost:3000/rdpassbookBYrid/${inputRid}`)
      .then((res) => {
        console.log(res.data.data);
        setData2(res.data.data);
      });
  };
  // ✅ State for Total Amount and Fine Amount
  const [Total, setTotal] = useState(0);
  const [FTotal, setFTotal] = useState(0);

  let Total1 = FTotal - Total;
  let TotalRdAmt = () => {
    axios.get("http://localhost:3000/totalamount/rdpassbook").then((res) => {
      console.log(res.data);
      setTotal(res.data.total_amount);
    });
  };
  let TotalFine_TotalRdAmt = () => {
    axios
      .get("http://localhost:3000/totalfineamount/rdpassbook")
      .then((res) => {
        console.log(res.data);
        setFTotal(res.data.total_fine_amount);
      });
  };
  //onload
  useEffect(() => {
    TotalFine_TotalRdAmt();
    TotalRdAmt();
  }, []);

  return (
    <>
      <div className="d-flex gap-2">
        <h6>Please Enter only Rid</h6>
        <input type="text" value={inputRid} onChange={handala1} />
      </div>
      <br />
      {/*...Identification...*/}
      <div className="d-flex gap-2">
        <h6>Customer PassBook Details Check</h6>
      </div>
      {/*...Button...*/}
      <Button
        variant="secondary"
        onClick={pass2}
        style={{ marginRight: "190px" }}
      >
        CPDetailRC
      </Button>
      {/*...Card...*/}
      <div className="container mt-4">
        <div className="row">
          <Card
            title="All Customer Deposit Amount"
            value={Total}
            subtitle="100%"
            color="warning"
            symbol="💰"
          />

          <Card
            title="All Customer DA + FA"
            value={FTotal}
            subtitle="100%"
            color="danger"
            symbol="💰"
          />
          <Card
            title="Fine Amount"
            value={Total1}
            subtitle="100%"
            color="primary"
            symbol="💰"
          />
        </div>
      </div>

      {/*...Table...*/}
      {/*<h6>Customer PassBook Details Check</h6>*/}
      <div>
        <h6>Customer PassBook Details Check</h6>
        <table className="table table-info">
          <thead>
            <tr>
              <th scope="col">PID</th>
              <th scope="col">RID</th>
              <th scope="col">Rd_Amount</th>
              <th scope="col">Fine_Amount</th>
              <th scope="col">R_Date</th>
              <th scope="col">Let_Day</th>
              <th scope="col">Flag</th>
            </tr>
          </thead>
          <tbody>
            {data3.map((item2) => {
              return (
                <tr key={item2.pid}>
                  <td>{item2.pid}</td>
                  <td>{item2.rid}</td>
                  <td>{item2.rdamt}</td>
                  <td>{item2.famt}</td>
                  <td>{item2.rddate}</td>
                  <td>{item2.lday}</td>
                  <td>{item2.flag ? "Yes" : "No"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
