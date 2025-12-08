import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  interface LatestMember {
    name: string;
    father_name: string;
    phone: string;
    joined_date: string;
    seat_no: number;
  }

  const [latestMember, setLatestMember] = useState<LatestMember[]>([]);

  useEffect(() => {
    const fetchLatestMembers = async () => {
      const response = await axios.get("/members/latestMembers", {
        withCredentials: true
      });
      console.log("response > ", response.data.data);
      setLatestMember(response.data.data || []);
    };

    fetchLatestMembers();
  }, []);

  return (
    <>
      <h2 className="mb-4">Dashboard</h2>

      {/* ---------------- Stats Cards ---------------- */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Total Members</h6>
            <div className="display-6 fw-bold">120</div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Paid This Month</h6>
            <div className="display-6 fw-bold text-success">78</div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Unpaid</h6>
            <div className="display-6 fw-bold text-danger">42</div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>New Joinings</h6>
            <div className="display-6 fw-bold text-primary">12</div>
          </div>
        </div>
      </div>

      {/* ---------------- Quick Links ---------------- */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Quick Actions</h5>

          <div className="d-flex gap-3 flex-wrap">
            <Link to="/member/add" className="btn btn-primary">
              ➕ Add Member
            </Link>
            <Link to="/member" className="btn btn-secondary">
              👥 View Members
            </Link>
            <Link to="/report" className="btn btn-warning">
              📄 View Report
            </Link>
            {/* 
            <Link to="/dues" className="btn btn-success">
              💰 Collect Dues
            </Link> 
            */}
          </div>
        </div>
      </div>

      {/* ---------------- Placeholder for Chart ---------------- */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Monthly Collection Overview</h5>

          <div
            className="border rounded d-flex justify-content-center align-items-center"
            style={{ height: "250px", background: "#fafafa" }}
          >
            {/* Replace with chart later */}
            <span className="text-muted">Chart will appear here</span>
          </div>
        </div>
      </div>

      {/* ---------------- Latest Members ---------------- */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">Latest Members</h5>

          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Father's Name</th>
                  <th>Phone</th>
                  <th>Joined Date</th>
                  <th>Seat No</th>
                </tr>
              </thead>

              <tbody>
                {latestMember && latestMember.map((m, i) => (
                    <tr key={i}>
                      <td>{i+1}</td>
                      <td>{m.name}</td>
                      <td>{m.father_name}</td>
                      <td>{m.phone}</td>
                      <td>{m.joined_date}</td>
                      <td>{m.seat_no}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
