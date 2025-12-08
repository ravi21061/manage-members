import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { memberList } from "../../redux/member/selector";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { addMember } from "../../redux/member/actions";
import type { Member } from "../../redux/member/types";

export default function AddMember() {
  const [name, setName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [joinedDate, setJoinedDate] = useState(new Date().toISOString().split('T')[0]);
  const [seat_no, setSeatNo] = useState("");
  const [status, setStatus] = useState("ACTIVE");
  const members = useSelector(memberList);
  const dispatch = useAppDispatch();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add member submission logic here

    

    const newMember: Member = {
      id: 0,
      name,
      father_name: fatherName,
      address,
      phone,
      joined_date: joinedDate,
      seat_no: parseInt(seat_no),
      status: status === 'ACTIVE' ? status : 'INACTIVE',
    };
    dispatch(addMember(newMember));
  };

  return (
    <>
      {/* back */}
      <Link to="/member" className="btn btn-secondary mb-3">
        Back to Members
      </Link>
      <h1 className="text-center">Add Member</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter member name"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="fatherName" className="form-label">
            Father's Name
          </label>
          <input
            type="text"
            className="form-control"
            id="fatherName"
            value={fatherName}
            onChange={(e) => setFatherName(e.target.value)}
            placeholder="Enter father's name"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="address" className="form-label">
            Address
          </label>
          <input
            type="text"
            className="form-control"
            id="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter address"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            type="text"
            className="form-control"
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="joinedDate" className="form-label">
            Joined Date
          </label>
          <input
            type="date"
            className="form-control"
            id="joinedDate"
            value={joinedDate}
            onChange={(e) => setJoinedDate(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="seat_no" className="form-label">
            Seat No.
          </label>
          <input
            type="text"
            className="form-control"
            id="seat_no"
            value={seat_no}
            onChange={(e) => setSeatNo(e.target.value)}
            placeholder="Enter seat number"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="status" className="form-label">
            Status
          </label>
          <select
            className="form-select"
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          Add Member
        </button>
      </form>
    </>
  );
}
