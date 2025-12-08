import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { getMemberById, updateMember } from "../../redux/member/actions";
import { useSelector } from "react-redux";
import { selectMemberById } from "../../redux/member/selector";
import type { MemberStatus } from "../../redux/member/types";

export default function EditMember() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams<{ id: string }>();
  if (!id) return <>Id not found</>;
  console.log('id > ', id);

  const member = useSelector(selectMemberById(parseInt(id)));

  useEffect(() => {
    if (!id) return;
    dispatch(getMemberById(id));
  }, [id]);

  const [name, setName] = useState(member?.name ?? '');
  const [fatherName, setFatherName] = useState(member?.father_name ?? '');
  const [address, setAddress] = useState(member?.address ?? '');
  const [phone, setPhone] = useState(member?.phone ?? '');
  const [joinedDate, setJoinedDate] = useState(member?.joined_date ?? '');
  const [seatNo, setSeatNo] = useState(member?.seat_no ?? 0);
  const [status, setStatus] = useState<MemberStatus>(
    member?.status ?? "ACTIVE"
  );

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const newMember = {
      id: parseInt(id),
      name: name,
      father_name: fatherName,
      address,
      phone,
      joined_date: joinedDate,
      seat_no: seatNo,
      status,
    };
    dispatch(updateMember(newMember));
  };

  return (
    <>
      <Link to="/member" className="btn btn-secondary mb-3">
        Back to Members
      </Link>
      <h1 className="text-center">Edit Member</h1>
      <form onSubmit={handleUpdate}>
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
          <label htmlFor="seatno" className="form-label">
            Seat No
          </label>
          <input
            type="number"
            className="form-control"
            id="seatno"
            value={seatNo}
            onChange={(e) => setSeatNo(parseInt(e.target.value))}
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
            onChange={(e) => setStatus(e.target.value as MemberStatus)}
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          Save Changes
        </button>
      </form>
    </>
  );
}
