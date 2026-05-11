import { useState } from "react";

const initialRows = [
  { id: 1, phone: "", expr: "" },
  { id: 2, phone: "", expr: "" },
  { id: 3, phone: "", expr: "" },
];

function safeEval(expr) {
  const trimmed = expr.trim();
  if (!trimmed) return { val: null, err: false };
  const cleaned = trimmed.replace(/[^0-9+\-*/(). ]/g, "");
  if (!cleaned) return { val: null, err: true };
  try {
    // eslint-disable-next-line no-new-func
    const result = Function('"use strict"; return (' + cleaned + ")")();
    if (typeof result !== "number" || !isFinite(result))
      return { val: null, err: true };
    return { val: Math.round(result * 100) / 100, err: false };
  } catch {
    return { val: null, err: true };
  }
}

const inputBase = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "8px",
  padding: "8px 12px",
  color: "#f0e6c8",
  caretColor: "#e2c96e",
  outline: "none",
  width: "100%",
  fontSize: "14px",
  fontFamily: "inherit",
  transition: "border 0.2s, background 0.2s",
};

function GoldInput({ style = {}, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      style={{
        ...inputBase,
        ...(focused
          ? {
              border: "1px solid rgba(226,201,110,0.65)",
              background: "rgba(255,255,255,0.09)",
            }
          : {}),
        ...style,
      }}
      onFocus={(e) => {
        setFocused(true);
        props.onFocus && props.onFocus(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        props.onBlur && props.onBlur(e);
      }}
    />
  );
}

export default function App() {
  const [rows, setRows] = useState(initialRows);
  const [uid, setUid] = useState(4);

  const updateRow = (id, field, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const addRow = () => {
    setRows((prev) => [...prev, { id: uid, phone: "", expr: "" }]);
    setUid((u) => u + 1);
  };

  const deleteRow = (id) => {
    setRows((prev) =>
      prev.length === 1
        ? prev.map((r) => (r.id === id ? { ...r, phone: "", expr: "" } : r))
        : prev.filter((row) => row.id !== id)
    );
  };

  const grandTotal = rows.reduce((acc, row) => {
    const { val, err } = safeEval(row.expr);
    return acc + (val !== null && !err ? val : 0);
  }, 0);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        fontFamily: "'Georgia', serif",
        padding: "48px 16px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
      }}
    >
      <div style={{ width: "100%", maxWidth: "860px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1
            style={{
              color: "#e2c96e",
              fontSize: "clamp(22px, 5vw, 36px)",
              fontWeight: "bold",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textShadow: "0 0 24px rgba(226,201,110,0.35)",
              marginBottom: "8px",
            }}
          >
            হিসাব ক্যালকুলেটর
          </h1>
          <div
            style={{
              width: "80px",
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, #e2c96e, transparent)",
              margin: "0 auto",
            }}
          />
          <p
            style={{
              color: "rgba(226,201,110,0.5)",
              fontSize: "13px",
              marginTop: "10px",
              letterSpacing: "0.05em",
            }}
          >
            Expression লিখুন — যেমন: 500 + 200 - 50 * 2 &nbsp;|&nbsp; ( ) সমর্থিত
          </p>
        </div>

        {/* Table Card */}
        <div
          style={{
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid rgba(226,201,110,0.2)",
            boxShadow:
              "0 25px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05)",
            backdropFilter: "blur(12px)",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: "540px",
              }}
            >
              {/* Head */}
              <thead>
                <tr
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(226,201,110,0.14), rgba(226,201,110,0.04))",
                    borderBottom: "1px solid rgba(226,201,110,0.22)",
                  }}
                >
                  {[
                    { label: "#", w: "48px" },
                    { label: "Phone Contact", w: "160px" },
                    { label: "Amount Expression  ( + − × ÷ )", w: "auto" },
                    { label: "Total", w: "120px" },
                    { label: "", w: "48px" },
                  ].map((col, i) => (
                    <th
                      key={i}
                      style={{
                        padding: "14px 14px",
                        textAlign: i === 3 ? "right" : "left",
                        fontSize: "11px",
                        fontWeight: "bold",
                        textTransform: "uppercase",
                        letterSpacing: "0.14em",
                        color: "#e2c96e",
                        width: col.w,
                        whiteSpace: "nowrap",
                        fontFamily: "'Georgia', serif",
                      }}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {rows.map((row, index) => {
                  const { val, err } = safeEval(row.expr);
                  const hasVal = val !== null && !err;
                  const isEven = index % 2 === 0;

                  return (
                    <Row
                      key={row.id}
                      row={row}
                      index={index}
                      isEven={isEven}
                      hasVal={hasVal}
                      val={val}
                      err={err}
                      onUpdate={updateRow}
                      onDelete={deleteRow}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div
            style={{
              padding: "14px 18px",
              borderTop: "1px solid rgba(226,201,110,0.1)",
              background: "rgba(0,0,0,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            <HoverButton onClick={addRow}>
              <span style={{ fontSize: "18px", lineHeight: 1 }}>+</span>
              &nbsp; নতুন Row যোগ করুন
            </HoverButton>
            <span
              style={{ color: "rgba(255,255,255,0.28)", fontSize: "12px" }}
            >
              {rows.length} rows
            </span>
          </div>
        </div>

        {/* Grand Total */}
        <div
          style={{
            marginTop: "16px",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <div
            style={{
              padding: "14px 24px",
              borderRadius: "12px",
              background: "rgba(226,201,110,0.1)",
              border: "1px solid rgba(226,201,110,0.3)",
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                color: "rgba(226,201,110,0.65)",
                fontFamily: "'Georgia', serif",
              }}
            >
              Grand Total
            </span>
            <span
              style={{
                fontSize: "clamp(18px, 4vw, 26px)",
                fontWeight: "bold",
                color: "#e2c96e",
                fontFamily: "'Georgia', serif",
              }}
            >
              {(Math.round(grandTotal * 100) / 100).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Hint */}
        <p
          style={{
            textAlign: "center",
            marginTop: "16px",
            fontSize: "12px",
            color: "rgba(255,255,255,0.22)",
            letterSpacing: "0.04em",
          }}
        >
          * = গুণ &nbsp;|&nbsp; / = ভাগ &nbsp;|&nbsp; Enter চাপলে হিসাব হবে
        </p>
      </div>
    </div>
  );
}

/* ── Row component ── */
function Row({ row, index, isEven, hasVal, val, err, onUpdate, onDelete }) {
  const [hovered, setHovered] = useState(false);

  const bgColor = hovered
    ? "rgba(226,201,110,0.07)"
    : isEven
    ? "rgba(255,255,255,0.012)"
    : "rgba(255,255,255,0.026)";

  let totalBg = "rgba(255,255,255,0.04)";
  let totalColor = "rgba(255,255,255,0.25)";
  let totalBorder = "rgba(255,255,255,0.08)";
  let totalText = "—";

  if (err) {
    totalBg = "rgba(255,60,60,0.12)";
    totalColor = "#ff8080";
    totalBorder = "rgba(255,80,80,0.3)";
    totalText = "Invalid";
  } else if (hasVal) {
    totalBg = "rgba(226,201,110,0.15)";
    totalColor = "#e2c96e";
    totalBorder = "rgba(226,201,110,0.4)";
    totalText = val.toLocaleString();
  }

  return (
    <tr
      style={{
        background: bgColor,
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        transition: "background 0.18s",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Serial */}
      <td style={{ padding: "10px 12px", textAlign: "center" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: "rgba(226,201,110,0.13)",
            border: "1px solid rgba(226,201,110,0.28)",
            color: "#e2c96e",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          {index + 1}
        </span>
      </td>

      {/* Phone */}
      <td style={{ padding: "10px 10px" }}>
        <GoldInput
          type="tel"
          placeholder="017XXXXXXXX"
          value={row.phone}
          onChange={(e) => onUpdate(row.id, "phone", e.target.value)}
        />
      </td>

      {/* Expression */}
      <td style={{ padding: "10px 10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <GoldInput
            type="text"
            placeholder="500 + 200 - 50 * 2"
            value={row.expr}
            onChange={(e) => onUpdate(row.id, "expr", e.target.value)}
            style={{ fontFamily: "monospace", fontSize: "13px" }}
          />
        </div>
      </td>

      {/* Total */}
      <td style={{ padding: "10px 10px", textAlign: "right" }}>
        <span
          style={{
            display: "inline-block",
            padding: "6px 14px",
            borderRadius: "8px",
            background: totalBg,
            color: totalColor,
            border: `1px solid ${totalBorder}`,
            fontSize: err ? "11px" : "14px",
            fontWeight: "bold",
            minWidth: "80px",
            textAlign: "center",
            transition: "all 0.25s ease",
            fontFamily: "'Georgia', serif",
          }}
        >
          {totalText}
        </span>
      </td>

      {/* Delete */}
      <td style={{ padding: "10px 8px", textAlign: "center" }}>
        <DeleteBtn onClick={() => onDelete(row.id)} visible={hovered} />
      </td>
    </tr>
  );
}

/* ── Delete button ── */
function DeleteBtn({ onClick, visible }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      style={{
        width: "28px",
        height: "28px",
        borderRadius: "50%",
        border: "1px solid rgba(255,80,80,0.3)",
        background: hov ? "rgba(255,80,80,0.28)" : "rgba(255,80,80,0.12)",
        color: "#ff8080",
        fontSize: "16px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.2s, background 0.2s",
        lineHeight: 1,
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      ×
    </button>
  );
}

/* ── Gold hover button ── */
function HoverButton({ onClick, children }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "8px 16px",
        borderRadius: "8px",
        border: "1px solid rgba(226,201,110,0.28)",
        background: hov
          ? "rgba(226,201,110,0.18)"
          : "rgba(226,201,110,0.08)",
        color: "#e2c96e",
        fontSize: "14px",
        cursor: "pointer",
        fontFamily: "'Georgia', serif",
        transition: "background 0.2s",
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {children}
    </button>
  );
}