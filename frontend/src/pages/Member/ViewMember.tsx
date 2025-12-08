import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { deleteMembr } from "../../redux/member/actions";
import { selectMemberById } from "../../redux/member/selector";
import CollectDues from "../../components/CollectDues";
import Invoices from "../../components/Invoices";

export interface DuesHistory {
  invoice_year: number;
  months: { month: string; status: string }[];
}

export default function ViewMember() {
  
  const { id } = useParams();
  if (!id) return <>Id not found</>;
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const member = useSelector(selectMemberById(parseInt(id)));

  const deleteMember = async () => {
    await dispatch(deleteMembr(parseInt(id)));
    navigate('/member');
  };

  // MODAL
  const [showModal, setShowModal] = useState(false);

  // DUES HISTORY
  const [dueStatus, setDueStatus] = useState<number>(1);
  const [duesHistory, setDuesHistory] = useState<DuesHistory[]>([]);

  // Fetch dues history
  useEffect(() => {
    const fetchDuesHistory = async () => {
      try {
        const response = await axios.get(`/members/${id}/invoices`, { withCredentials: true });
        const invoices = response.data.data;

        const historyMap: { [key: number]: any[] } = {};

        invoices.forEach((inv: any) => {
          const year = inv.invoice_year;
          const monthIndex = inv.invoice_month - 1;

          const monthName = new Date(year, monthIndex).toLocaleString("default", {
            month: "long",
          });

          const status = inv.payment_status === "paid" ? "paid" : "unpaid";

          if (!historyMap[year]) historyMap[year] = [];

          historyMap[year].push({ month: monthName, status });
        });

        const formatted = Object.keys(historyMap).map((year) => ({
          invoice_year: parseInt(year),
          months: historyMap[parseInt(year)],
        }));

        setDuesHistory(formatted);

      } catch (error) {
        console.error("Error loading dues:", error);
      }
    };

    fetchDuesHistory();
  }, [dueStatus, id]);

  return (
    <>
      <div className="mb-3">
        <Link to="/member" className="btn btn-secondary">
          Back to Members
        </Link>
      </div>

      <h1 className="text-center">View Member</h1>

      <div className="mb-3 float-end">
        <Link to={`/member/edit/${member?.id}`} className="btn btn-primary">
          Edit Member
        </Link>

        <button onClick={deleteMember} className="ms-2 btn btn-danger">
          Delete Member
        </button>

        <button onClick={() => setShowModal(true)} className="ms-2 btn btn-success">
          Collect Dues
        </button>
      </div>

      <div>
        <p><strong>Name:</strong> {member?.name}</p>
        <p><strong>Father's Name:</strong> {member?.father_name}</p>
        <p><strong>Address:</strong> {member?.address}</p>
        <p><strong>Phone:</strong> {member?.phone}</p>
        <p><strong>Joined Date:</strong> {member?.joined_date}</p>
        <p><strong>Seat No:</strong> {member?.seat_no}</p>

        <p>
          <strong>Status:</strong>{" "}
          {member?.status === "ACTIVE" ? (
            <span style={{ color: "green" }}>ACTIVE</span>
          ) : (
            <span style={{ color: "red" }}>INACTIVE</span>
          )}
        </p>
      </div>

      {/* Show Modal */}
      {member && showModal && (
        <CollectDues
          closeModal={() => setShowModal(false)}
          member={member}
          dueStatus={dueStatus}
          setDueStatus={setDueStatus}
        />
      )}

      {/* Show Dues History */}
      <Invoices duesHistory={duesHistory} />
    </>
  );
}
