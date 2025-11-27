import React, { useState } from "react";

const ApprovalControls = ({ handleDecision }) => {
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [reason, setReason] = useState("");

  return (
    <div>
      <button
        style={{ marginRight: 10 }}
        onClick={() => handleDecision("approved")}
      >
        Approve
      </button>

      <button onClick={() => setShowRejectInput(!showRejectInput)}>Reject</button>

      {showRejectInput && (
        <div style={{ marginTop: 10 }}>
          <textarea
            placeholder="Enter rejection reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            style={{ width: "100%", marginBottom: 5 }}
          />
          <button onClick={() => handleDecision("rejected", reason)}>
            Submit Rejection
          </button>
        </div>
      )}
    </div>
  );
};

export default ApprovalControls;
