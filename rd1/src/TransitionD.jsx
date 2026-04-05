import Button from "react-bootstrap/Button";
import axios from "axios";
import { useEffect, useState } from "react";
import logo1 from "./logo1.png";
import lodo2 from "./lodo2.png";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

export default function TransitionD() {
  const [data, setData] = useState([]);

  //save data
  //save Data
  const [ridd, setRidd] = useState(0);
  const [fg, setFg] = useState(0);
  const [ld, setLd] = useState(0);
  const [pfamt, setFamt] = useState(0);
  const [rdamtt, setRdamt] = useState(0);
  const [rdt, setRdt] = useState("");

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  let hndl1 = (e) => {
    setRidd(e.target.value);
  };
  let hndl2 = (e) => {
    setFg(e.target.value == 1);
  };
  let hndl3 = (e) => {
    setLd(e.target.value);
  };
  let hndl4 = (e) => {
    setFamt(e.target.value);
  };
  let hndl5 = (e) => {
    setRdamt(e.target.value);
  };
  let hndl6 = (e) => {
    setRdt(e.target.value);
  };

  let Addpassbook = () => {
    const pdt = {
      rid: ridd,
      rdamt: rdamtt,
      rddate: rdt,
      lday: ld,
      famt: pfamt,
      flag: fg,
    };

    axios.post("http://localhost:3000/rdpassbook/save", pdt).then((res) => {
      alert("Success...!");
      console.log(res.data);
      setShow(false);
      Details(); // table refresh
    });
  };

  //const [show, setShow] = useState(false);

  //delete
  const Delete = (pid) => {
    axios.delete(`http://localhost:3000/rdpassbook/delete/${pid}`).then(() => {
      alert("Deleted Successfully");
      Details(); // table refresh
    });
  };
  //update
  //update
  const [show1, setUShow] = useState(false);
  const uhandleClose = () => setUShow(false);
  const uhandleShow = () => setUShow(true);

  const [upidd, setUPidd] = useState(0);
  const [uridd, setURidd] = useState(0);
  const [ufg, setUFg] = useState(0);
  const [uld, setULd] = useState(0);
  const [ufamt, setUFamt] = useState(0);
  const [urdamtt, setURdamt] = useState(0);
  const [urdt, setURdt] = useState("");

  let getdata = (id, pid, flag, lday, famt, rdamt, rddate) => {
    setURidd(id);
    setUPidd(pid);
    setUFg(flag);
    setULd(lday);
    setUFamt(famt);
    setURdamt(rdamt);
    setURdt(rddate);
    uhandleShow();
  };
  let uhndl1 = (e) => {
    setURidd(e.target.value);
  };
  let uhndl2 = (e) => {
    setUFg(e.target.value == 1);
  };
  let uhndl3 = (e) => {
    setULd(e.target.value);
  };
  let uhndl4 = (e) => {
    setUFamt(e.target.value);
  };
  let uhndl5 = (e) => {
    setURdamt(e.target.value);
  };
  let uhndl6 = (e) => {
    setURdt(e.target.value);
  };

  let Updatdata = () => {
    const updt = {
      pid: upidd,
      rid: uridd,
      flag: ufg,
      lday: uld,
      famt: ufamt,
      rdamt: urdamtt,
      rddate: urdt, // ✅ correct
    };
    axios
      .put(`http://localhost:3000/rdpassbook/update/${upidd}`, updt)
      .then((res) => {
        alert("Success...!");
        console.log(res.data);

        Details();
        setUShow(false);
      });
  };

  //Display

  let Details = () => {
    axios.get("http://localhost:3000/rdpassbook").then((res) => {
      console.log(res.data.rdpassbook);
      setData(res.data.rdpassbook);

      setShow(false);
    });
  };

  useEffect(() => {
    Details();
  }, []);
  return (
    <>
      {/*... save... */}
      {/*Add Data */}
      <Button variant="primary" onClick={handleShow}>
        Add Paymemt
      </Button>
      <Modal show={show} onHide={handleClose}>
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
              <h3 id="deposit" className="mb-0">
                Recurring Deposit System
              </h3>
              <small> Develop By 2025 - 2026</small>
            </div>

            {/* Right Logo */}
            <div
              style={{
                width: "90px",
                height: "90px",

                textAlign: "center",
              }}
            >
              <img src={lodo2} alt="Logo" width="90" height="90" />
            </div>
          </div>
        </Modal.Header>
        <Modal.Body>
          <Form.Control
            type="number"
            onChange={hndl1}
            placeholder="Enter  RId"
          />
          <br />
          <Form.Control
            type="number"
            onChange={hndl5}
            placeholder="Enter Rd_Amount"
          />

          <br />

          <Form.Control
            type="date"
            onChange={hndl6}
            placeholder="Enter Rd_Date"
          />
          <br />
          <Form.Control
            type="number"
            onChange={hndl3}
            placeholder="Enter Lday"
          />
          <br />
          <Form.Control
            type="number"
            onChange={hndl4}
            placeholder="Enter F_Amount"
          />
          <br />
          <Form.Control
            type="number"
            onChange={hndl2}
            placeholder="Enter a Flag"
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={Addpassbook}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
      {/*... update... */}
      {/*...update */}
      <Modal show={show1} onHide={uhandleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control
            type="number"
            value={uridd}
            onChange={uhndl1}
            placeholder="Enter  RId"
          />
          <br />
          <Form.Control
            type="number"
            value={ufg}
            onChange={uhndl2}
            placeholder="Enter a Flag"
          />
          <br />
          <Form.Control
            type="number"
            value={uld}
            onChange={uhndl3}
            placeholder="Enter Lday"
          />
          <br />
          <Form.Control
            type="number"
            value={ufamt}
            onChange={uhndl4}
            placeholder="Enter F_Amount"
          />
          <br />
          <Form.Control
            type="number"
            value={urdamtt}
            onChange={uhndl5}
            placeholder="Enter Rd_Amount"
          />
          <br />
          <Form.Control
            type="date"
            value={urdt}
            onChange={uhndl6}
            placeholder="Enter Rd_Date"
          />
          <br />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={uhandleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={Updatdata}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>

      {/*... Display... */}
      <table className="table table-info">
        <thead>
          <tr>
            <th scope="col">PID</th>
            <th scope="col">RID</th>
            <th scope="col">RD Amount</th>
            <th scope="col">Deposit Date</th>
            <th scope="col">LetDay</th>
            <th scope="col">Fine_Amount</th>
            <th scope="col">Flag</th>
            <th scope="col">Delete</th>

            <th scope="col">Update</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => {
            return (
              <tr key={item.pid}>
                <td>{item.pid}</td>
                <td>{item.rid}</td>
                <td>{item.rdamt}</td>
                <td>{item.rddate}</td> {/* Deposit Date */}
                <td>{item.lday}</td>
                <td>{item.famt}</td>
                <td>{item.flag ? "Yes" : "No"}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => Delete(item.pid)}
                  >
                    Delete
                  </Button>
                </td>
                <td>
                  {
                    <Button
                      variant="warning"
                      onClick={() =>
                        getdata(
                          item.rid,
                          item.pid,
                          item.flag,
                          item.lday,
                          item.famt,
                          item.rdamt,
                          item.rddate, // ✅ correct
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
