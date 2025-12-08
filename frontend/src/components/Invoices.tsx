import type { DuesHistory } from "../pages/Member/ViewMember";

interface InvoiceProps {
  duesHistory: DuesHistory[];
}

export default function Invoices({ duesHistory }: InvoiceProps) {

    console.log('duesHistory > ', duesHistory);

  return (
    <div>
      <h2 className="mt-5">Dues History</h2>

      {duesHistory.length === 0 && (
        <p className="text-muted">No dues history available.</p>
      )}

      {duesHistory.map((sessionData, index) => (
        <div key={index} className="mb-4">
          <h5 className="fw-bold">{sessionData.invoice_year}</h5>

          <div className="d-flex flex-wrap gap-3">
            {sessionData.months.map((monthData, idx) => (
              <div
                key={idx}
                className={`p-2 border rounded ${
                  monthData.status === 'paid'
                    ? "bg-success text-white"
                    : "bg-danger text-white"
                }`}
              >
                <div className="fw-bold">{monthData.month}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
