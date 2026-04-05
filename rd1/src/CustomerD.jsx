import Button from "react-bootstrap/Button";
import axios from "axios";
import { useEffect, useState } from "react";

import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import logo from "./logo.png";
import logo1 from "./logo1.png";
export default function CustomerD() {
  const [data, setData] = useState([]);
  const [show, setShow] = useState(false);

  //save data in Table
  // const [show, setShow] = useState(false);

  const [name1, setName] = useState("");
  const [accupation1, setAccupation] = useState("");
  const [acno1, setAcno] = useState("");
  const [adno, setAdno] = useState("");
  const [adr, setAdr] = useState("");
  const [ag, setAg] = useState("");
  const [dof, setDof] = useState("");
  const [gdr, setGdr] = useState("");
  const [mbno, setMbno] = useState("");
  const [pno, setPno] = useState("");
  const [rdamt1, setRdamt] = useState(0);
  const [rddt, setRddt] = useState("");
  const [nname1, setNname] = useState("");
  const [npn, setNpn] = useState("");
  const [nadn, setNadn] = useState("");
  const [nadr, setNadr] = useState("");

  let hndl1 = (e) => {
    setName(e.target.value);
  };
  let hndl2 = (e) => {
    setAccupation(e.target.value);
  };
  let hndl3 = (e) => {
    setAcno(e.target.value);
  };
  let hndl4 = (e) => {
    setAdno(e.target.value);
  };
  let hndl5 = (e) => {
    setAdr(e.target.value);
  };
  let hndl6 = (e) => {
    setAg(e.target.checked);
  };
  let hndl7 = (e) => {
    setDof(e.target.value);
  };
  let hndl8 = (e) => {
    setGdr(e.target.value);
  };
  let hndl9 = (e) => {
    setMbno(e.target.value);
  };
  let hndl10 = (e) => {
    setPno(e.target.value);
  };
  let hndl11 = (e) => {
    setRdamt(parseInt(e.target.value || 0));
  };
  let hndl12 = (e) => {
    setRddt(e.target.value);
  };
  let hndl13 = (e) => {
    setNname(e.target.value);
  };
  let hndl14 = (e) => {
    setNpn(e.target.value);
  };
  let hndl15 = (e) => {
    setNadn(e.target.value);
  };
  let hndl16 = (e) => {
    setNadr(e.target.value);
  };
  let AddCustmer = () => {
    const cdt = {
      name: name1,
      accupation: accupation1,
      acno: acno1,
      adharno: adno,
      addr: adr,
      agree: ag ? 1 : 0,
      dob: dof,
      gender: gdr,
      mob: mbno,
      panno: pno,
      rdamt: rdamt1,
      rddate: rddt,
      nname: nname1,
      npanno: npn,
      nadharno: nadn,
      naddr: nadr,
    };

    axios.post("http://localhost:3000/rduser/save", cdt).then((res) => {
      alert("success...!");
      console.log(res.data);
      setShow(false);
      Detail(); // 👈 refresh table
    });
  };

  //Delete data from table
  const DeleteCustomer = (id) => {
    axios.delete(`http://localhost:3000/rduser/delete/${id}`).then(() => {
      alert("Deleted Successfully...!");
      Detail();
    });
  };
  // Update data in table
  const [uid, setUId] = useState(0);
  const [uname1, setUName] = useState("");
  const [uaccupation1, setUAccupation] = useState("");
  const [uacno1, setUAcno] = useState("");
  const [uadno, setUAdno] = useState("");
  const [uadr, setUAdr] = useState("");
  const [uag, setUAg] = useState("");
  const [udof, setUDof] = useState("");
  const [ugdr, setUGdr] = useState("");
  const [umbno, setUMbno] = useState("");
  const [upno, setUPno] = useState("");
  const [urdamt1, setURdamt] = useState(0);
  const [urddt, setURddt] = useState("");
  const [unname1, setUNname] = useState("");
  const [unpn, setUNpn] = useState("");
  const [unadn, setUNadn] = useState("");
  const [unadr, setUNadr] = useState("");
  const [show1, setUShow] = useState(false);
  const uhandleClose = () => setUShow(false);
  const uhandleShow = () => setUShow(true);

  let getdata = (
    id,
    name,
    accupation,
    acno,
    adharno,
    addr,
    agree,
    dob,
    gender,
    mob,
    panno,
    rdamt,
    rddate,
    nname,
    npanno,
    nadharno,
    naddr,
  ) => {
    setUId(id);
    setUName(name);
    setUAccupation(accupation);
    setUAcno(acno);
    setUAdno(adharno);
    setUAdr(addr);
    setUAg(agree);
    setUDof(dob);
    setUGdr(gender);
    setUMbno(mob);
    setUPno(panno);
    setURdamt(rdamt);
    setURddt(rddate);
    setUNname(nname);
    setUNpn(npanno);
    setUNadn(nadharno);
    setUNadr(naddr);
    uhandleShow();
  };

  let uhndl1 = (e) => {
    setUName(e.target.value);
  };
  let uhndl2 = (e) => {
    setUAccupation(e.target.value);
  };
  let uhndl3 = (e) => {
    setUAcno(e.target.value);
  };
  let uhndl4 = (e) => {
    setUAdno(e.target.value);
  };
  let uhndl5 = (e) => {
    setUAdr(e.target.value);
  };
  let uhndl6 = (e) => {
    setUAg(e.target.checked);
  };
  let uhndl7 = (e) => {
    setUDof(e.target.value);
  };
  let uhndl8 = (e) => {
    setUGdr(e.target.value);
  };
  let uhndl9 = (e) => {
    setUMbno(e.target.value);
  };
  let uhndl10 = (e) => {
    setUPno(e.target.value);
  };
  let uhndl11 = (e) => {
    setURdamt(e.target.value);
  };
  let uhndl12 = (e) => {
    setURddt(e.target.value);
  };
  let uhndl13 = (e) => {
    setUNname(e.target.value);
  };
  let uhndl14 = (e) => {
    setUNpn(e.target.value);
  };
  let uhndl15 = (e) => {
    setUNadn(e.target.value);
  };
  let uhndl16 = (e) => {
    setUNadr(e.target.value);
  };

  let UUpdateDetails = () => {
    const ucdt = {
      rid: uid,
      name: uname1,
      accupation: uaccupation1,
      acno: uacno1,
      adharno: uadno,
      addr: uadr,
      agree: uag ? 1 : 0,
      dob: udof,
      gender: ugdr,
      mob: umbno,
      panno: upno,
      rdamt: urdamt1,
      rddate: urddt,
      nname: unname1,
      npanno: unpn,
      nadharno: unadn,
      naddr: unadr,
    };
    axios
      .put(`http://localhost:3000/rduser/update/${uid}`, ucdt)
      .then((res) => {
        console.log(res.data);
        alert("success...!");
        Detail();
        setUShow(false);
      });
  };
  //save data in state and display in table
  let Detail = () => {
    axios.get("http://localhost:3000/rduser").then((res) => {
      console.log(res.data.rduser);
      setData(res.data.rduser);
    });
  };

  useEffect(() => {
    Detail();
  }, []);
  return (
    <>
      {/* save data in Table */}

      <Button onClick={() => setShow(true)}>Add Customer</Button>

      <Modal show={show} onHide={() => setShow(false)} size="lg">
        {/* 🔥 HEADER WITH LOGOS */}
        <Modal.Header closeButton>
          <div className="w-100 d-flex justify-content-between align-items-center">
            {/* Left Logo */}
            <div
              style={{
                width: "120px",
                height: "120px",
                textAlign: "center",
              }}
            >
              <img src={logo1} alt="Logo" width="125" height="125" />
            </div>

            {/* Title */}
            <div className="text-center">
              <h3 className="mb-0">Recurring Deposit System</h3>
              <small> Develop By 2025 - 2026</small>
            </div>

            {/* Right Logo */}
            <div
              style={{
                width: "120px",
                height: "120px",

                textAlign: "center",
              }}
            >
              <img src={logo} alt="Logo" width="120" height="120" />
            </div>
          </div>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {/* Name */}
            <Form.Group className="mb-2">
              <Form.Label>Name</Form.Label>
              <Form.Control value={name1} onChange={hndl1} />
            </Form.Group>

            {/* DOB + Gender */}
            <Row>
              <Col md={6}>
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control type="date" value={dof} onChange={hndl7} />
              </Col>

              <Col md={6}>
                <Form.Label>Gender</Form.Label>
                <div>
                  <Form.Check
                    inline
                    label="Male"
                    value="Male"
                    type="radio"
                    name="gender"
                    checked={gdr === "Male"}
                    onChange={hndl8}
                  />

                  <Form.Check
                    inline
                    label="Female"
                    value="Female"
                    type="radio"
                    name="gender"
                    checked={gdr === "Female"}
                    onChange={hndl8}
                  />

                  <Form.Check
                    inline
                    label="Other"
                    value="Other"
                    type="radio"
                    name="gender"
                    checked={gdr === "Other"}
                    onChange={hndl8}
                  />
                </div>
              </Col>
            </Row>

            {/* RD Date + Amount */}
            <Row className="mt-2">
              <Col md={6}>
                <Form.Label>RD Date</Form.Label>
                <Form.Control type="date" value={rddt} onChange={hndl12} />
              </Col>

              <Col md={6}>
                <Form.Label>RD Amount</Form.Label>
                <Form.Control type="number" value={rdamt1} onChange={hndl11} />
              </Col>
            </Row>

            {/* Address */}
            <Form.Group className="mt-2">
              <Form.Label>Address</Form.Label>
              <Form.Control value={adr} onChange={hndl5} />
            </Form.Group>

            {/* Other Fields */}
            <Form.Group className="mt-2">
              <Form.Label>Occupation</Form.Label>
              <Form.Control value={accupation1} onChange={hndl2} />
            </Form.Group>

            <Form.Group className="mt-2">
              <Form.Label>Account Number</Form.Label>
              <Form.Control value={acno1} onChange={hndl3} />
            </Form.Group>

            <Form.Group className="mt-2">
              <Form.Label>Aadhar Number</Form.Label>
              <Form.Control value={adno} onChange={hndl4} />
            </Form.Group>

            <Form.Group className="mt-2">
              <Form.Label>Mobile Number</Form.Label>
              <Form.Control value={mbno} onChange={hndl9} />
            </Form.Group>

            <Form.Group className="mt-2">
              <Form.Label>PAN Number</Form.Label>
              <Form.Control value={pno} onChange={hndl10} />
            </Form.Group>

            {/* Nominee */}
            <Form.Group className="mt-3">
              <Form.Label>Nominee Name</Form.Label>
              <Form.Control value={nname1} onChange={hndl13} />
            </Form.Group>

            <Row className="mt-2">
              <Col md={6}>
                <Form.Label>Nominee Aadhar</Form.Label>
                <Form.Control value={nadn} onChange={hndl15} />
              </Col>

              <Col md={6}>
                <Form.Label>Nominee PAN</Form.Label>
                <Form.Control value={npn} onChange={hndl14} />
              </Col>
            </Row>

            <Form.Group className="mt-2">
              <Form.Label>Nominee Address</Form.Label>
              <Form.Control value={nadr} onChange={hndl16} />
            </Form.Group>

            {/* Agree */}
            <Form.Check
              className="mt-3"
              label="I Agree"
              checked={ag === true}
              onChange={hndl6}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={AddCustmer}>
            Save
          </Button>
        </Modal.Footer>
        <div className="alert alert-warning mt-3 shadow-sm rounded">
          <h5 className="text-danger">Terms & Conditions</h5>
          <ul className="mb-0">
            <li>The minimum and maximum deposit period is 12 months</li>
            <li>Completion of 12 months is mandatory</li>
            <li>
              After completing 12 months, 14% interest will be given on the
              total deposited amount and the full amount will be returned
            </li>
            <li>Withdrawal before 12 months will attract a penalty</li>
            <li>In such cases, 40% of the total amount will be deducted</li>
          </ul>
          <ul className="mb-0">
            <li>न्यूनतम एवं अधिकतम जमा अवधि 12 महीने है</li>
            <li>12 महीने पूर्ण करना अनिवार्य है</li>
            <li>
              12 महीने पूर्ण होने पर कुल जमा राशि पर 14% ब्याज दिया जाएगा और
              पूरी राशि वापस कर दी जाएगी
            </li>
            <li>12 महीने से पहले निकासी करने पर पेनल्टी लगेगी</li>
            <li>ऐसी स्थिति में कुल राशि का 40% काट लिया जाएगा</li>
          </ul>
        </div>
      </Modal>

      {/*....*/}
      {/* Update Modal */}
      <Modal show={show1} onHide={uhandleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control
            type="text"
            value={uname1}
            onChange={uhndl1}
            placeholder="Enter a Name"
          />
          <br />
          <Form.Control
            type="text"
            value={uaccupation1}
            onChange={uhndl2}
            placeholder="Enter Accupation"
          />
          <br />
          <Form.Control
            type="text"
            value={uacno1}
            onChange={uhndl3}
            placeholder="Enter Account_Number"
          />
          <br />
          <Form.Control
            type="text"
            value={uadno}
            onChange={uhndl4}
            placeholder="Enter Aadhar_Number"
          />
          <br />
          <Form.Control
            type="text"
            value={uadr}
            onChange={uhndl5}
            placeholder="Address"
          />
          <br />
          <Form.Check
            type="checkbox"
            value={uag ? 1 : 0}
            onChange={uhndl6}
            placeholder="Agree"
          />
          <br />
          <Form.Control
            type="date"
            value={udof}
            label="Active"
            onChange={uhndl7}
            placeholder="Date"
          />

          <br />
          <Form.Control
            type="text"
            value={ugdr}
            onChange={uhndl8}
            placeholder="Gender"
          />
          <br />
          <Form.Control
            type="text"
            value={umbno}
            onChange={uhndl9}
            placeholder="Mobile_Number"
          />
          <br />
          <Form.Control
            type="text"
            value={upno}
            onChange={uhndl10}
            placeholder="Pen_Number"
          />
          <br />
          <Form.Control
            type="number"
            value={urdamt1}
            onChange={uhndl11}
            placeholder="Rd_Amount"
          />
          <br />
          <Form.Control
            type="date"
            value={urddt}
            onChange={uhndl12}
            placeholder="Rd_Date"
          />
          <br />
          <Form.Control
            type="text"
            value={unname1}
            onChange={uhndl13}
            placeholder="N_Name"
          />
          <br />
          <Form.Control
            type="text"
            value={unpn}
            onChange={uhndl14}
            placeholder="N_PanNumber	"
          />
          <br />
          <Form.Control
            type="text"
            value={unadn}
            onChange={uhndl15}
            placeholder="N_AadharNumber"
          />
          <br />
          <Form.Control
            type="text"
            value={unadr}
            onChange={uhndl16}
            placeholder="N_Address"
          />
          <br />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={uhandleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={UUpdateDetails}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>

      {/*   */}

      {/*...Display....*/}
      <table className="table table-primary">
        <thead>
          <tr>
            <th scope="col">RID</th>
            <th scope="col">Name</th>
            <th scope="col">Address</th>
            <th scope="col">Date of Birth</th>
            <th scope="col">Gender</th>
            <th scope="col">RD Date</th>
            <th scope="col">RD Amount</th>
            <th scope="col">Occupation</th>
            <th scope="col">Account Number</th>
            <th scope="col">Aadhar Number</th>
            <th scope="col">Mobile Number</th>
            <th scope="col">PAN Number</th>
            <th scope="col">Nominee Name</th>
            <th scope="col">Nominee Address</th>
            <th scope="col">Nominee Aadhar</th>
            <th scope="col">Nominee PAN</th>
            <th scope="col">Agree</th>
            <th scope="col">Delete</th>
            <th scope="col">Update</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => {
            return (
              <tr key={item.rid}>
                <td>{item.rid}</td>
                <td>{item.name}</td>
                <td>{item.addr}</td>
                <td>{item.dob}</td>
                <td>{item.gender}</td>
                <td>{item.rddate}</td>
                <td>{item.rdamt}</td>
                <td>{item.accupation}</td>
                <td>{item.acno}</td>
                <td>{item.adharno}</td>
                <td>{item.mob}</td>
                <td>{item.panno}</td>
                <td>{item.nname}</td>
                <td>{item.naddr}</td>
                <td>{item.nadharno}</td>
                <td>{item.npanno}</td>
                <td>{item.agree ? "Yes" : "No"}</td>
                {/* Delete Button */}
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => DeleteCustomer(item.rid)}
                  >
                    Delete
                  </Button>
                </td>
                {/* Update Button */}
                <td>
                  {
                    <Button
                      variant="warning"
                      onClick={() =>
                        getdata(
                          item.rid,
                          item.name,
                          item.accupation,
                          item.acno,
                          item.adharno,
                          item.addr,
                          item.agree === 1 ? "No" : "Yes",
                          item.dob,
                          item.gender,
                          item.mob,
                          item.panno,
                          item.rdamt,
                          item.rddate,
                          item.nname,
                          item.npanno,
                          item.nadharno,
                          item.naddr,
                        )
                      }
                    >
                      UPDATE
                    </Button>
                  }
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
