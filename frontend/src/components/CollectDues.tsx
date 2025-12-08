import { useState } from "react";
import axios from "axios";
import type { Member } from "../redux/member/types";

interface CollectDuesProps {
    closeModal: () => void;
    member: Member;
    dueStatus: number;
    setDueStatus: React.Dispatch<React.SetStateAction<number>>;
}

export default function CollectDues({ closeModal, member, dueStatus, setDueStatus }: CollectDuesProps) {
  
    const allMonths = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    const [collectDuesData, setCollectDuesData] = useState({
        invoice_year: new Date().getFullYear(),
        invoice_month: new Date().getMonth() + 1,
        payment_status: "paid",
    });

    const collectFee = async (e: React.FormEvent) => {
        e.preventDefault();

    if (!member?.id) {
        alert("Member not loaded!");
        return;
    }

    try {
        await axios.post(
            `/members/collectPayment/${member.id}`,
            {
                ...collectDuesData,
            }, 
            {
                withCredentials: true 
            }
        );

        alert("Dues collected successfully!");
        setDueStatus((d) => d + 1);
        closeModal();

    } catch (error) {
        console.error("Error collecting dues:", error);
        alert("Failed to collect dues.");
    }
  };

  return (
    <>
      <div className="modal fade show d-block custom-modal" tabIndex={-1}>
        <div className="modal-dialog">
          <form onSubmit={collectFee}>
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Collect Dues</h5>
                <button type="button" className="btn-close" onClick={closeModal}></button>
              </div>

              <div className="modal-body">

                {/* Year */}
                <div className="mb-3">
                  <label className="form-label">Year</label>
                  <select
                    className="form-select"
                    value={collectDuesData.invoice_year}
                    onChange={(e) =>
                      setCollectDuesData({
                        ...collectDuesData,
                        invoice_year: parseInt(e.target.value),
                      })
                    }>
                    {[2022, 2023, 2024, 2025, 2026].map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                {/* Month */}
                <div className="mb-3">
                  <label className="form-label">Month</label>
                  <select
                    className="form-select"
                    value={collectDuesData.invoice_month}
                    onChange={(e) =>
                      setCollectDuesData({
                        ...collectDuesData,
                        invoice_month: parseInt(e.target.value),
                      })
                    }>
                    {allMonths.map((month, index) => (
                      <option key={month} value={index + 1}>{month}</option>
                    ))}
                  </select>
                </div>

                {/* Payment Status */}
                <div className="mb-3">
                  <label className="form-label">Payment Status</label>
                  <select
                    className="form-select"
                    value={collectDuesData.payment_status}
                    onChange={(e) =>
                      setCollectDuesData({
                        ...collectDuesData,
                        payment_status: e.target.value,
                      })
                    }>
                    <option value="paid">Paid</option>
                    <option value="unpaid">Unpaid</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>

              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={closeModal}>Close</button>
                <button className="btn btn-success">Submit</button>
              </div>

            </div>
          </form>
        </div>
      </div>

      {/* Backdrop */}
      <div className="modal-backdrop fade show custom-backdrop"></div>
    </>
  );
}
