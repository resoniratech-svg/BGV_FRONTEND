import RiskBadge from "./RiskBadge";

type Props = {
  decisionValue?: string;
  riskLevel?: string;
  onViewResult: () => void;
  onDecisionChange: (value: string) => void;
  onReverify: () => void;
};

function ResumeVerificationCard({
  decisionValue,
  riskLevel = "LOW",
  onViewResult,
  onDecisionChange,
  onReverify,
}: Props) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* View Result Button */}
      <button
        onClick={onViewResult}
        className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition"
      >
        View Result
      </button>

      {/* Risk Badge */}
      <RiskBadge riskLevel={riskLevel} verificationStatus="Verified" />

      {/* Decision Dropdown */}
      <select
        value={decisionValue || ""}
        onChange={(e) => onDecisionChange(e.target.value)}
        className="border rounded-xl px-3 py-2 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="" disabled>
          Decision
        </option>
        <option value="Verified">Verified</option>
        <option value="Not Verified">Not Verified</option>
        <option value="Fraud">Fraud</option>
        <option value="Rejected">Rejected</option>
      </select>

      {/* Reverify Button */}
      <button
        onClick={onReverify}
        className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition"
      >
        Reverify
      </button>
    </div>
  );
}

export default ResumeVerificationCard;