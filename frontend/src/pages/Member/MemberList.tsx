import { useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { deleteMembr, getMembers } from "../../redux/member/actions";
import { useSelector } from "react-redux";
import { memberList } from "../../redux/member/selector";

export default function MemberList() {

  const members = useSelector(memberList);

  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(getMembers());
  }, []);

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      dispatch(deleteMembr(id));
    }
  };

  return (
    <>
      <h1 className="text-center">Member List</h1>
      <Link to="/member/add" className="btn btn-primary">
        Add Member
      </Link>
      <Outlet />
      <table className="table mt-3">
        <thead>
          <tr>
            <th>Name</th>
            <th>Father's Name</th>
            <th>Address</th>
            <th>Phone</th>
            <th>Joined Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.name}</td>
              <td>{member.father_name}</td>
              <td>{member.address}</td>
              <td>{member.phone}</td>
              <td>{member.joined_date}</td>
              <td>{member.status}</td>
              <td>
                <Link
                  to={`/member/view/${member.id}`}
                  className="btn btn-info btn-sm me-2"
                >
                  View
                </Link>
                <Link
                  to={`/member/edit/${member.id}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(member.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
