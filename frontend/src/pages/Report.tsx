import { useState } from "react";
import axios from "axios";

export default function Report() {
  const shortMonths = [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  interface Invoices {
    invoice_month: number;
    payment_status: string;
  }

  interface ReportData {
    id: number;
    name: string;
    father_name: string;
    phone: string;
    joined_date: string;
    invoices: Invoices[];
  }

  const [paymentDate, setPaymentDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [paymentStatus, setPaymentStatus] = useState("unpaid");

  const [reportData, setReportData] = useState<ReportData[]>([]);
  console.log("reportData > ", reportData);

  const getReport = async () => {
    try {
      const response = await axios.get(
        `/reports/monthly?date=${paymentDate}&payment_status=${paymentStatus}`,
        { withCredentials: true }
      );
      setReportData(response.data?.data || []);
    } catch (error) {
      console.log("response error > ", error);
    }
  };

  return (
    <>
      <h1 className="text-center mb-4">Report</h1>

      {/* ---------------- Filters ---------------- */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Filters</h5>

          <div className="row g-3">
            {/* DATE FILTER */}
            <div className="col-md-4">
              <label className="form-label">Select Date</label>
              <input
                type="date"
                className="form-control"
                id="paymentDate"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
              />
            </div>

            {/* PAYMENT STATUS FILTER */}
            <div className="col-md-4 d-none">
              <label className="form-label">Payment Status</label>
              <select
                className="form-select"
                id="paymentStatus"
                onChange={(e) => setPaymentStatus(e.target.value)}
              >
                <option value="">All</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
                <option value="pending">Pending</option>
              </select>
            </div>
            <div className="col-md-4 d-flex align-items-end">
              <button className="btn btn-primary w-100" onClick={getReport}>
                Apply Filter
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- Report Table ---------------- */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Members Report</h5>

          <div className="table-responsive mt-3">
            <table className="table table-bordered table-striped">
              <thead className="table-light">
                <tr>
                  <th>S.No</th>
                  <th>Name</th>
                  <th>Father's Name</th>
                  <th>Phone</th>
                  <th>Joined Date</th>
                  <th>Dues List</th>
                </tr>
              </thead>

              <tbody>
                {reportData &&
                  reportData.map((m, i) => (
                    <tr key={m.id}>
                      <td>{i + 1}</td>
                      <td>{m.name}</td>
                      <td>{m.father_name}</td>
                      <td>{m.phone}</td>
                      <td>{m.joined_date}</td>
                      <td>
                        <div className="d-flex flex-wrap gap-2">
                          {(m.invoices || []).map((d, j) => (
                            <div
                              key={j}
                              className="d-flex align-items-center border rounded px-2 py-1"
                              style={{ background: "#fafafa" }}
                            >
                              <span
                                style={{
                                  fontSize: "12px",
                                  marginRight: "6px",
                                  color:
                                    d.payment_status === "paid"
                                      ? "green"
                                      : "red",
                                }}
                              >
                                ●
                              </span>
                              <span className="small">
                                {shortMonths[d.invoice_month] || ""}
                              </span>
                            </div>
                          ))}
                        </div>
                      </td>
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
