import { useState } from "react";

// ── Icons (inline SVG helpers) ──────────────────────────────────────────────
const Icon = ({ d, size = 20, color = "currentColor", strokeWidth = 1.8, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const StarIcon = ({ filled = true, size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "#F59E0B" : "none"} stroke="#F59E0B" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const VerifiedBadge = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#4F46E5">
    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeWidth="0" />
    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ── Shared Components ───────────────────────────────────────────────────────
const Avatar = ({ initials = "PS", size = 36, bg = "#4F46E5", color = "#fff", online = false, src }) => (
  <div style={{ position: "relative", display: "inline-flex" }}>
    <div style={{
      width: size, height: size, borderRadius: "50%", background: src ? "transparent" : bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.35, fontWeight: 700, color, overflow: "hidden", flexShrink: 0
    }}>
      {src ? <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initials}
    </div>
    {online && <span style={{
      position: "absolute", bottom: 1, right: 1, width: size * 0.22, height: size * 0.22,
      background: "#22C55E", borderRadius: "50%", border: "2px solid white"
    }} />}
  </div>
);

const Stars = ({ rating = 5, size = 14 }) => (
  <span style={{ display: "inline-flex", gap: 1 }}>
    {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} filled={i <= Math.floor(rating)} size={size} />)}
  </span>
);

// ── RESPONSIVE GLOBAL STYLES ────────────────────────────────────────────────
// Centralized breakpoints so every page (mobile-first Transactions/Profile
// screens AND the desktop-first Expert/Booking screens) adapts at the same
// thresholds. Inline styles are used everywhere else, so these rules only
// touch the few properties that truly need to change with viewport width.
const GlobalStyles = () => (
  <style>{`
    * { box-sizing: border-box; }
    html, body { -webkit-text-size-adjust: 100%; overflow-x: hidden; }
    img { max-width: 100%; }

    .cs-desktop-only { display: block; }
    .cs-mobile-only { display: none; }

    .cs-page-px { padding-left: 32px; padding-right: 32px; }
    .cs-main-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
    .cs-book-grid { display: grid; grid-template-columns: 1fr 380px; gap: 28px; }
    .cs-cols2-20 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .cs-cols2-12 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .cs-cols4-12 { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 12px; }
    .cs-sidebar-sticky { position: sticky; top: 80px; align-self: start; }
    .cs-security-bar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    .cs-pay-btn { margin-left: auto; }
    .cs-bottom-pad-mobile { padding-bottom: 0; }
    .cs-ml-44 { margin-left: 44px; }
    .cs-feature-row { display: flex; flex-wrap: wrap; gap: 24px; }

    @media (max-width: 880px) {
      .cs-desktop-only { display: none; }
      .cs-mobile-only { display: block; }
      .cs-page-px { padding-left: 16px; padding-right: 16px; }
      .cs-main-grid { grid-template-columns: 1fr; gap: 22px; }
      .cs-book-grid { grid-template-columns: 1fr; gap: 22px; }
      .cs-cols2-20 { grid-template-columns: 1fr; gap: 14px; }
      .cs-sidebar-sticky { position: static; top: auto; }
      .cs-security-bar { flex-direction: column; align-items: stretch; text-align: left; }
      .cs-pay-btn { margin-left: 0; width: 100%; justify-content: center; }
      .cs-bottom-pad-mobile { padding-bottom: 96px; }
      .cs-ml-44 { margin-left: 0; }
      .cs-feature-row { gap: 14px; }
    }
    @media (max-width: 640px) {
      .cs-cols4-12 { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 420px) {
      .cs-cols2-12 { grid-template-columns: 1fr; }
    }
  `}</style>
);

// ── BOTTOM NAV (mobile) ─────────────────────────────────────────────────────
const MobileNav = ({ active, navigate }) => {
  const items = [
    { id: "transactions", label: "Dashboard", icon: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" },
    { id: "bookings", label: "Bookings", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
    { id: null, label: "New Session", icon: null },
    { id: "messages", label: "Messages", icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" },
    { id: "profile", label: "Profile", icon: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" },
  ];
  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff",
      borderTop: "1px solid #E5E7EB", display: "flex", alignItems: "center",
      justifyContent: "space-around", height: 64, zIndex: 100, maxWidth: 430, margin: "0 auto"
    }}>
      {items.map((item, i) => {
        if (!item.id) return (
          <button key={i} style={{
            width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg,#4F46E5,#7C3AED)",
            border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 14px rgba(79,70,229,0.4)", marginTop: -24
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        );
        const isActive = active === item.id;
        return (
          <button key={i} onClick={() => navigate(item.id)} style={{
            background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column",
            alignItems: "center", gap: 3, color: isActive ? "#4F46E5" : "#9CA3AF", padding: "4px 8px"
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={item.icon} />
            </svg>
            <span style={{ fontSize: 10, fontWeight: isActive ? 600 : 400 }}>{item.label}</span>
            {item.id === "messages" && (
              <span style={{
                position: "absolute", background: "#EF4444", color: "#fff", fontSize: 9, fontWeight: 700,
                borderRadius: "50%", width: 14, height: 14, display: "flex", alignItems: "center", justifyContent: "center",
                marginTop: -18, marginLeft: 18
              }}>2</span>
            )}
          </button>
        );
      })}
    </nav>
  );
};

// ── TOP NAV (mobile) ────────────────────────────────────────────────────────
const MobileHeader = ({ title, subtitle, back, navigate }) => (
  <header style={{ background: "#fff", borderBottom: "1px solid #F3F4F6", padding: "12px 16px" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {back && (
          <button onClick={() => navigate(back)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
        )}
        {!back && (
          <button style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 30, height: 30, background: "#4F46E5", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </div>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#1a1a2e" }}>consolto</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ position: "relative" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
          </svg>
          <span style={{
            position: "absolute", top: -4, right: -4, background: "#EF4444", color: "#fff",
            fontSize: 9, fontWeight: 700, borderRadius: "50%", width: 14, height: 14,
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>3</span>
        </div>
        <button onClick={() => navigate("profile")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }} aria-label="Open profile">
          <Avatar size={34} bg="#D97706" online={true} initials="PS" />
        </button>
      </div>
    </div>
  </header>
);

// ── DESKTOP HEADER ──────────────────────────────────────────────────────────
const DesktopHeader = ({ navigate, activePage }) => (
  <header style={{
    background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "0 32px",
    display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 50
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => navigate("expert-profile")}>
        <div style={{ width: 36, height: 36, background: "#4F46E5", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        </div>
        <span style={{ fontWeight: 800, fontSize: 20, color: "#1a1a2e" }}>Consolto</span>
      </div>
      <div style={{
        display: "flex", alignItems: "center", background: "#F9FAFB", border: "1px solid #E5E7EB",
        borderRadius: 10, padding: "8px 14px", gap: 8, width: 280
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input placeholder="Search for experts, topics..." style={{ border: "none", background: "none", outline: "none", fontSize: 13, color: "#374151", width: "100%" }} />
      </div>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <button onClick={() => navigate("expert-profile")} style={{ background: "none", border: "none", cursor: "pointer", fontWeight: 600, color: "#374151", fontSize: 14 }}>Explore Experts</button>
      <button style={{ background: "none", border: "none", cursor: "pointer", fontWeight: 600, color: "#374151", fontSize: 14, display: "flex", alignItems: "center", gap: 4 }}>
        For Learners
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8">
        <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
      </svg>
      <Avatar size={36} online={true} initials="AV" bg="#3B82F6" />
    </div>
  </header>
);

// ══════════════════════════════════════════════════════════════════════════════
// PAGE 1 — Transactions (Mobile)
// ══════════════════════════════════════════════════════════════════════════════
const TransactionsPage = ({ navigate }) => {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Earnings", "Payouts", "Refunds", "Payments"];

  const tabIcons = {
    Earnings: "M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6",
    Payouts: "M5 10l7-7m0 0l7 7m-7-7v18",
    Refunds: "M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15",
    Payments: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  };

  const summaryCards = [
    { label: "Total Earnings", value: "₹86,450", sub: "28 transactions", color: "#16A34A" },
    { label: "Total Payouts", value: "- ₹61,890", sub: "4 transactions", color: "#EF4444" },
    { label: "Total Refunds", value: "- ₹1,200", sub: "1 transaction", color: "#F97316" },
    { label: "Net Amount", value: "₹23,360", sub: "Available Balance", color: "#4F46E5", info: true },
  ];

  const txGroups = [
    {
      label: "Today",
      items: [
        { icon: "session", name: "Session with Priya Sharma", sub: "30 Min Consultation · 25 May 2024", badge: "Completed", badgeColor: "#16A34A", amount: "+ ₹1,500", type: "Earnings", time: "10:24 AM", amtColor: "#16A34A" },
        { icon: "bank", name: "Payout to HDFC Bank", sub: "Account ending with 4567", badge: "Transferred", badgeColor: "#3B82F6", amount: "- ₹10,000", type: "Payout", time: "09:15 AM", amtColor: "#EF4444" },
        { icon: "session", name: "Session with Amit Verma", sub: "60 Min Consultation · 24 May 2024", badge: "Completed", badgeColor: "#16A34A", amount: "+ ₹2,400", type: "Earnings", time: "Yesterday, 6:30 PM", amtColor: "#16A34A" },
        { icon: "payment", name: "Payment for Pro Membership", sub: "Monthly Plan", badge: "Completed", badgeColor: "#16A34A", amount: "- ₹999", type: "Payment", time: "Yesterday, 3:10 PM", amtColor: "#EF4444" },
      ]
    },
    {
      label: "Yesterday",
      items: [
        { icon: "session", name: "Session with Neha Kapoor", sub: "30 Min Consultation · 23 May 2024", badge: "Completed", badgeColor: "#16A34A", amount: "+ ₹1,200", type: "Earnings", time: "11:45 PM", amtColor: "#16A34A" },
        { icon: "refund", name: "Refund for Session", sub: "Session with Rahul Mehta · 20 May 2024", badge: "Refunded", badgeColor: "#F97316", amount: "- ₹1,200", type: "Refund", time: "10:20 AM", amtColor: "#EF4444" },
      ]
    },
    {
      label: "This Week",
      items: [
        { icon: "session", name: "Session with Rahul Mehta", sub: "30 Min Consultation · 20 May 2024", badge: "Completed", badgeColor: "#16A34A", amount: "+ ₹1,500", type: "Earnings", time: "20 May, 4:30 PM", amtColor: "#16A34A" },
        { icon: "bank", name: "Payout to ICICI Bank", sub: "Account ending with 7890", badge: "Transferred", badgeColor: "#3B82F6", amount: "- ₹5,000", type: "Payout", time: "19 May, 11:00 AM", amtColor: "#EF4444" },
        { icon: "session", name: "Session with Sneha Kapoor", sub: "60 Min Consultation · 18 May 2024", badge: "Completed", badgeColor: "#16A34A", amount: "+ ₹2,000", type: "Earnings", time: "18 May, 7:20 PM", amtColor: "#16A34A" },
      ]
    }
  ];

  const TxIcon = ({ type }) => {
    const styles = {
      session: { bg: "#EEF2FF", color: "#4F46E5", d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
      bank: { bg: "#ECFDF5", color: "#16A34A", d: "M3 10l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 21V12h6v9" },
      payment: { bg: "#EFF6FF", color: "#3B82F6", d: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
      refund: { bg: "#FFF7ED", color: "#F97316", d: "M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15" },
    };
    const s = styles[type] || styles.session;
    return (
      <div style={{ width: 42, height: 42, borderRadius: 12, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={s.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d={s.d} />
        </svg>
      </div>
    );
  };

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <MobileHeader navigate={navigate} />
      <div style={{ padding: "16px 16px 90px" }}>
        {/* Title */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: "#111827", margin: 0 }}>Transactions</h1>
            <p style={{ fontSize: 13, color: "#6B7280", margin: "2px 0 0" }}>View your earnings, payouts and payments.</p>
          </div>
          <button style={{
            display: "flex", alignItems: "center", gap: 6, padding: "8px 12px",
            border: "1.5px solid #4F46E5", borderRadius: 10, background: "#fff",
            color: "#4F46E5", fontWeight: 600, fontSize: 12, cursor: "pointer"
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Download Statement
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 14, scrollbarWidth: "none" }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              display: "flex", alignItems: "center", gap: 5, padding: "7px 14px",
              borderRadius: 20, border: activeTab === tab ? "none" : "1.5px solid #E5E7EB",
              background: activeTab === tab ? "#4F46E5" : "#fff",
              color: activeTab === tab ? "#fff" : "#374151",
              fontWeight: 600, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0
            }}>
              {tabIcons[tab] && (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={tabIcons[tab]} />
                </svg>
              )}
              {tab}
            </button>
          ))}
        </div>

        {/* Date Filter */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, gap: 8 }}>
          <button style={{
            display: "flex", alignItems: "center", gap: 6, padding: "7px 12px",
            border: "1.5px solid #E5E7EB", borderRadius: 8, background: "#fff",
            color: "#374151", fontSize: 13, fontWeight: 500, cursor: "pointer",
            minWidth: 0, flex: 1, overflow: "hidden"
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" style={{ flexShrink: 0 }}>
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>1 May 2024 – 31 May 2024</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}><path d="M6 9l6 6 6-6" /></svg>
          </button>
          <button style={{
            display: "flex", alignItems: "center", gap: 5, padding: "7px 12px",
            border: "1.5px solid #E5E7EB", borderRadius: 8, background: "#fff",
            color: "#374151", fontSize: 13, fontWeight: 500, cursor: "pointer", flexShrink: 0
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            Filter
          </button>
        </div>

        {/* Summary Cards */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 14, marginBottom: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          {summaryCards.map(c => (
            <div key={c.label} style={{ padding: "10px 0" }}>
              <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, marginBottom: 4, display: "flex", alignItems: "center", gap: 4 }}>
                {c.label}
                {c.info && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>}
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: c.color, marginBottom: 2 }}>{c.value}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>{c.sub}</div>
            </div>
          ))}
        </div>

        {/* Transaction Groups */}
        {txGroups.map(group => (
          <div key={group.label} style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 10 }}>{group.label}</h3>
            <div style={{ background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              {group.items.map((tx, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "13px 14px",
                  borderBottom: i < group.items.length - 1 ? "1px solid #F3F4F6" : "none"
                }}>
                  <TxIcon type={tx.icon} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", marginBottom: 3 }}>{tx.name}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      {tx.sub}
                      <span style={{
                        padding: "1px 7px", borderRadius: 20, fontSize: 10, fontWeight: 600,
                        background: tx.badgeColor + "18", color: tx.badgeColor
                      }}>{tx.badge}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: tx.amtColor }}>{tx.amount}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>{tx.type}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>{tx.time}</div>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Load More */}
        <button style={{ width: "100%", padding: "12px", background: "none", border: "none", color: "#4F46E5", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          Load More
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
        </button>

        {/* Security Banner */}
        <div style={{ background: "#EEF2FF", borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>100% Secure Transactions</div>
            <div style={{ fontSize: 11, color: "#6B7280" }}>All transactions are secure and encrypted. <span style={{ color: "#4F46E5" }}>Learn more</span></div>
          </div>
        </div>
      </div>
      <MobileNav active="transactions" navigate={navigate} />
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// PAGE 2 — Public Profile Preview (Mobile)
// ══════════════════════════════════════════════════════════════════════════════
const PublicProfilePage = ({ navigate }) => {
  const expertiseTags = ["Career Guidance", "Interview Preparation", "Resume Review", "LinkedIn Optimization", "Personal Branding", "Soft Skills Coaching"];

  const reviews = [
    { name: "Amit Verma", verified: true, date: "25 May 2024", rating: 5, text: "Great experience! Got detailed feedback on my resume and interview preparation techniques.", outcome: "Interview Ready", color: "#4F46E5", initials: "AV", bg: "#3B82F6" },
    { name: "Neha Kapoor", verified: true, date: "23 May 2024", rating: 4, text: "Very insightful session. Helped me improve my LinkedIn profile and personal branding.", outcome: "Personal Branding", color: "#16A34A", initials: "NK", bg: "#16A34A" },
    { name: "Rohit Singh", verified: true, date: "20 May 2024", rating: 5, text: "Very practical advice and actionable steps. Highly recommended!", outcome: "Career Clarity", color: "#4F46E5", initials: "RS", bg: "#7C3AED" },
  ];

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <MobileHeader back="expert-profile" navigate={navigate} />
      <div style={{ padding: "16px 16px 160px" }}>
        {/* Title */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111827", margin: 0 }}>Public Profile Preview</h1>
            <p style={{ fontSize: 13, color: "#6B7280", margin: "3px 0 0" }}>This is how others see your profile.</p>
          </div>
          <button style={{
            display: "flex", alignItems: "center", gap: 5, padding: "8px 12px",
            border: "1.5px solid #4F46E5", borderRadius: 10, background: "#fff",
            color: "#4F46E5", fontWeight: 600, fontSize: 12, cursor: "pointer"
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
            Edit Profile
          </button>
        </div>

        {/* Profile Card */}
        <div style={{ background: "#EEF2FF", borderRadius: 16, padding: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <Avatar size={72} online={true} initials="PS" bg="#D97706" />
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 17, fontWeight: 800, color: "#111827" }}>Priya Sharma</span>
                  <VerifiedBadge />
                </div>
                <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>Career Consultant & Interview Coach</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                  <Stars rating={4.9} size={12} />
                  <span style={{ fontSize: 12, color: "#374151", fontWeight: 600 }}>4.9</span>
                  <span style={{ fontSize: 11, color: "#6B7280" }}>(128 Reviews)</span>
                  <span style={{ fontSize: 11, color: "#6B7280" }}>|</span>
                  <span style={{ fontSize: 11, color: "#4F46E5", fontWeight: 600 }}>👍 98% Recommended</span>
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 6, flexWrap: "wrap" }}>
                  {[
                    { icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", text: "8+ Years Experience" },
                    { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z", text: "Bengaluru, India" },
                    { icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945", text: "English, Hindi" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2"><path d={item.icon} /></svg>
                      <span style={{ fontSize: 11, color: "#6B7280" }}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <button style={{
              display: "flex", alignItems: "center", gap: 5, padding: "6px 10px",
              border: "1.5px solid #4F46E5", borderRadius: 8, background: "#fff",
              color: "#4F46E5", fontWeight: 600, fontSize: 11, cursor: "pointer", flexShrink: 0
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
              Share Profile
            </button>
          </div>
          <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, margin: "0 0 6px" }}>
            I help professionals gain clarity in their career, crack interviews and grow with confidence. With 8+ years of experience, I've guided 500+ clients to achieve their goals.
          </p>
          <button style={{ background: "none", border: "none", color: "#4F46E5", fontWeight: 600, fontSize: 13, cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: 4 }}>
            Read More <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
          </button>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginTop: 14, background: "#fff", borderRadius: 12, padding: "12px 8px" }}>
            {[
              { icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8z", val: "1,248", label: "Followers" },
              { icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z", val: "128", label: "Reviews" },
              { icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", val: "1,850", label: "Sessions" },
              { icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z", val: "98%", label: "Recommend" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 4 }}>
                  <path d={s.icon} />
                </svg>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#111827" }}>{s.val}</div>
                <div style={{ fontSize: 10, color: "#6B7280" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Areas of Expertise */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: "0 0 10px" }}>Areas of Expertise</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {expertiseTags.map(tag => (
              <span key={tag} style={{ padding: "5px 12px", border: "1.5px solid #E5E7EB", borderRadius: 20, fontSize: 12, color: "#374151" }}>{tag}</span>
            ))}
          </div>
        </div>

        {/* About Me */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: "0 0 10px" }}>About Me</h3>
          {[
            { icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438", text: "Specialized in career clarity, interview prep and professional growth." },
            { icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z", text: "Worked with professionals across IT, Marketing, Finance and more." },
            { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", text: "Personalized 1:1 sessions tailored to your goals and experience." },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
                <path d={item.icon} />
              </svg>
              <span style={{ fontSize: 13, color: "#374151" }}>{item.text}</span>
            </div>
          ))}
        </div>

        {/* Top Reviews */}
        <div style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: 0 }}>Top Reviews</h3>
            <button style={{ background: "none", border: "none", color: "#4F46E5", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>View All Reviews →</button>
          </div>
          {reviews.map((r, i) => (
            <div key={i} style={{ borderBottom: i < reviews.length - 1 ? "1px solid #F3F4F6" : "none", paddingBottom: i < reviews.length - 1 ? 14 : 0, marginBottom: i < reviews.length - 1 ? 14 : 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <Avatar size={36} initials={r.initials} bg={r.bg} />
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{r.name}</span>
                      <span style={{ fontSize: 11, color: "#3B82F6", display: "flex", alignItems: "center", gap: 3 }}>
                        <VerifiedBadge /> Verified
                      </span>
                    </div>
                    <Stars rating={r.rating} size={12} />
                  </div>
                </div>
                <span style={{ fontSize: 11, color: "#9CA3AF" }}>{r.date}</span>
              </div>
              <p style={{ fontSize: 12, color: "#374151", margin: "0 0 8px", lineHeight: 1.5 }}>{r.text}</p>
              <span style={{ padding: "3px 10px", background: r.color + "12", border: `1px solid ${r.color}30`, borderRadius: 20, fontSize: 11, color: r.color, fontWeight: 500 }}>
                Outcome Achieved: {r.outcome}
              </span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 14 }}>
            {[0, 1, 2].map(i => <div key={i} style={{ width: i === 0 ? 16 : 6, height: 6, borderRadius: 3, background: i === 0 ? "#4F46E5" : "#D1D5DB" }} />)}
          </div>
        </div>
      </div>

      {/* Bottom CTA — sits just above the tab bar */}
      <div style={{ position: "fixed", bottom: 64, left: 0, right: 0, maxWidth: 430, margin: "0 auto", padding: "10px 16px", background: "#fff", borderTop: "1px solid #F3F4F6", zIndex: 90 }}>
        <button onClick={() => navigate("book-session")} style={{
          width: "100%", padding: "14px", background: "linear-gradient(135deg,#4F46E5,#7C3AED)",
          border: "none", borderRadius: 14, color: "#fff", fontWeight: 700, fontSize: 15,
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          Share Profile
        </button>
      </div>
      <MobileNav active="profile" navigate={navigate} />
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// PAGE 3 — Expert Profile (Desktop)
// ══════════════════════════════════════════════════════════════════════════════
const ExpertProfilePage = ({ navigate }) => {
  const outcomes = [
    { icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", label: "Career Switch", color: "#16A34A", bg: "#ECFDF5" },
    { icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", label: "Resume Review", color: "#7C3AED", bg: "#F3E8FF" },
    { icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z", label: "Mock Interviews", color: "#D97706", bg: "#FEF3C7" },
    { icon: "M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z", label: "Salary Negotiation", color: "#DC2626", bg: "#FEF2F2" },
    { icon: "M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z", label: "Other Goals", color: "#EC4899", bg: "#FDF2F8" },
  ];

  const features = [
    { icon: "M15 10l4.553-2.069A1 1 0 0121 8.876V15.124a1 1 0 01-1.447.894L15 14M3 8h12a2 2 0 012 2v4a2 2 0 01-2 2H3a2 2 0 01-2-2V10a2 2 0 012-2z", title: "1:1 Video Call", sub: "Private & confidential session" },
    { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", title: "Quick Response", sub: "Typically replies in under 1 hour" },
    { icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", title: "Safe & Secure", sub: "Your privacy is our priority" },
    { icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", title: "Flexible Schedule", sub: "Reschedule or cancel easily" },
  ];

  const stats = [
    { val: "15,000+", label: "Professionals Trained", color: "#4F46E5", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857" },
    { val: "4.9/5", label: "Average Rating", color: "#F59E0B", icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" },
    { val: "95%", label: "Would Recommend", color: "#16A34A", icon: "M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z" },
    { val: "3,200+", label: "Sessions Completed", color: "#F97316", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
  ];

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="cs-desktop-only"><DesktopHeader navigate={navigate} activePage="expert-profile" /></div>
      <div className="cs-mobile-only"><MobileHeader navigate={navigate} /></div>

      {/* Breadcrumb */}
      <div className="cs-page-px cs-desktop-only" style={{ padding: "10px 0", display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#6B7280" }}>
        <span>Home</span><span>›</span><span>Experts</span><span>›</span><span style={{ color: "#111827", fontWeight: 500 }}>Priya Sharma</span>
      </div>

      <div className="cs-page-px cs-main-grid cs-bottom-pad-mobile" style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 16, paddingBottom: 40 }}>
        {/* LEFT */}
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", background: "#FEF3C7", borderRadius: 20, marginBottom: 12 }}>
            <StarIcon size={12} />
            <span style={{ fontSize: 12, fontWeight: 600, color: "#92400E" }}>Top Rated Expert</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 32, fontWeight: 800, color: "#111827", margin: 0 }}>Priya Sharma</h1>
            <VerifiedBadge />
          </div>
          <p style={{ fontSize: 16, color: "#6B7280", margin: "0 0 12px" }}>Career Coach & Interview Expert</p>

          <div style={{ display: "flex", gap: 20, marginBottom: 16, fontSize: 14, color: "#374151", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Stars rating={4.9} /><strong>4.9</strong><span style={{ color: "#6B7280" }}>(1,284 reviews)</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8z" /></svg>
              18K Followers
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
              3,200 Sessions
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
            {[
              { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", title: "Verified Expert", sub: "Identity & background verified", color: "#16A34A" },
              { icon: "M13 10V3L4 14h7v7l9-11h-7z", title: "Responds in < 1 Hour", sub: "Typically replies instantly", color: "#3B82F6" },
              { icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z", title: "98%", sub: "Session Completion Rate", color: "#7C3AED" },
            ].map((b, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 10, padding: "12px", border: "1px solid #E5E7EB" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={b.color} strokeWidth="1.8"><path d={b.icon} /></svg>
                  <span style={{ fontSize: 13, fontWeight: 700, color: b.color }}>{b.title}</span>
                </div>
                <div style={{ fontSize: 11, color: "#6B7280" }}>{b.sub}</div>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 14, color: "#374151", lineHeight: 1.7, marginBottom: 20 }}>
            Helping professionals switch careers, crack interviews, and negotiate better salaries.
          </p>

          {/* Popular Outcomes */}
          <div style={{ background: "#fff", borderRadius: 14, padding: 20, marginBottom: 20, border: "1px solid #E5E7EB" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6" /></svg>
              <span style={{ fontWeight: 700, fontSize: 15, color: "#111827" }}>Popular Outcomes</span>
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {outcomes.map((o, i) => (
                <div key={i} style={{ textAlign: "center", cursor: "pointer" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: o.bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 6px" }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={o.color} strokeWidth="1.8"><path d={o.icon} /></svg>
                  </div>
                  <div style={{ fontSize: 12, color: "#374151", fontWeight: 500 }}>{o.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div style={{ background: "#fff", borderRadius: 14, padding: 20, border: "1px solid #E5E7EB" }}>
            <div style={{ fontSize: 36, color: "#4F46E5", lineHeight: 1, marginBottom: 8 }}>"</div>
            <p style={{ fontSize: 14, color: "#374151", lineHeight: 1.7, fontStyle: "italic", margin: "0 0 14px" }}>
              Priya ma'am gave me the clarity and confidence I needed to switch my career. Highly recommended!
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar size={36} initials="AS" bg="#7C3AED" />
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>Ankita S.</div>
                <div style={{ fontSize: 12, color: "#6B7280", display: "flex", alignItems: "center", gap: 4 }}>
                  Placed at <span style={{ color: "#4285F4", fontWeight: 700 }}>G</span><span style={{ color: "#EA4335", fontWeight: 700 }}>o</span><span style={{ color: "#FBBC05", fontWeight: 700 }}>o</span><span style={{ color: "#4285F4", fontWeight: 700 }}>g</span><span style={{ color: "#34A853", fontWeight: 700 }}>l</span><span style={{ color: "#EA4335", fontWeight: 700 }}>e</span>
                </div>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                {[0,1,2].map(i => <div key={i} style={{ width: i===0?16:6, height: 6, borderRadius: 3, background: i===0?"#4F46E5":"#D1D5DB" }} />)}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          {/* Hero Video Card */}
          <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: 20, position: "relative", height: 340, background: "linear-gradient(135deg,#312E81,#7C3AED,#4F46E5)" }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", padding: 32 }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#fff", lineHeight: 1.4, marginBottom: 24 }}>
                Get clarity.<br /><span style={{ textDecoration: "underline" }}>Take action.</span><br />Grow your career.
              </div>
              <button style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.95)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8, boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#4F46E5"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              </button>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.85)" }}>Watch Priya's Intro Video</span>
            </div>
            <div style={{ position: "absolute", bottom: 16, left: 16, right: 16, background: "rgba(0,0,0,0.6)", borderRadius: 10, padding: "8px 12px", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ display: "flex" }}>
                {["AV","NK","RS"].map((i,idx) => <div key={idx} style={{ width: 24, height: 24, borderRadius: "50%", background: ["#3B82F6","#16A34A","#7C3AED"][idx], border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: "white", marginLeft: idx > 0 ? -6 : 0 }}>{i}</div>)}
              </div>
              <span style={{ fontSize: 12, color: "#fff" }}>Loved by 1,000+ learners across India 💙</span>
            </div>
          </div>

          {/* Feature Grid */}
          <div className="cs-cols2-12" style={{ marginBottom: 20 }}>
            {features.map((f, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 16, border: "1px solid #E5E7EB", textAlign: "center" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 8 }}>
                  <path d={f.icon} />
                </svg>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 3 }}>{f.title}</div>
                <div style={{ fontSize: 11, color: "#6B7280" }}>{f.sub}</div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="cs-cols4-12" style={{ marginBottom: 20 }}>
            {stats.map((s, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, padding: "14px 10px", border: "1px solid #E5E7EB", textAlign: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={s.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 6 }}>
                  <path d={s.icon} />
                </svg>
                <div style={{ fontSize: 16, fontWeight: 800, color: s.color, marginBottom: 3 }}>{s.val}</div>
                <div style={{ fontSize: 10, color: "#6B7280" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Booking Bar (desktop) */}
      <div className="cs-desktop-only" style={{ position: "sticky", bottom: 0, background: "#fff", borderTop: "1px solid #E5E7EB", padding: "14px 32px", display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ background: "linear-gradient(135deg,#2563EB,#3B82F6)", borderRadius: 12, padding: "12px 20px", color: "#fff" }}>
          <div style={{ fontSize: 11, opacity: 0.85 }}>Starting at</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>₹499</div>
          <div style={{ fontSize: 11, opacity: 0.85 }}>for 30 min session</div>
        </div>
        {[
          { icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", title: "Flexible Durations", sub: "30 / 60 / 90 mins" },
          { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", title: "100% Secure Booking", sub: "Easy cancellation" },
          { icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z", title: "Trusted by 50K+", sub: "Learners worldwide" },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><path d={item.icon} /></svg>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{item.title}</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>{item.sub}</div>
            </div>
          </div>
        ))}
        <button onClick={() => navigate("book-session")} style={{
          marginLeft: "auto", padding: "14px 28px",
          background: "linear-gradient(135deg,#2563EB,#3B82F6)",
          border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, fontSize: 15,
          cursor: "pointer", display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap"
        }}>
          Book 1:1 Session →
        </button>
        <div style={{ fontSize: 11, color: "#6B7280", textAlign: "center", whiteSpace: "nowrap" }}>🔒 Secure. Private. Impactful.</div>
      </div>

      {/* Bottom Booking Bar (mobile) */}
      <div className="cs-mobile-only" style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #E5E7EB", padding: "10px 16px", display: "flex", alignItems: "center", gap: 12, zIndex: 90 }}>
        <div>
          <div style={{ fontSize: 10, color: "#9CA3AF" }}>Starting at</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#111827" }}>₹499</div>
        </div>
        <button onClick={() => navigate("book-session")} style={{
          flex: 1, padding: "13px 16px",
          background: "linear-gradient(135deg,#2563EB,#3B82F6)",
          border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, fontSize: 14,
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6
        }}>
          Book 1:1 Session →
        </button>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// PAGE 4 — Book Session (Desktop)
// ══════════════════════════════════════════════════════════════════════════════
const BookSessionPage = ({ navigate }) => {
  const [selectedSession, setSelectedSession] = useState(0);
  const [selectedDate, setSelectedDate] = useState(22);
  const [selectedTime, setSelectedTime] = useState("10:00 AM");

  const sessionTypes = [
    { mins: 30, title: "30 Min Quick Guidance", desc: "Get quick clarity and actionable advice on your specific question or challenge.", price: "₹499", features: ["1:1 Video Call", "Focused Guidance"], popular: true, color: "#4F46E5" },
    { mins: 60, title: "60 Min Deep Consultation", desc: "Dive deeper into your goals and get a customized plan to move forward.", price: "₹999", features: ["1:1 Video Call", "Action Plan", "Resource Sharing"], popular: false, color: "#7C3AED" },
    { mins: 90, title: "90 Min Strategy Session", desc: "Comprehensive session to solve complex challenges and create a long-term strategy.", price: "₹1,999", features: ["1:1 Video Call", "Detailed Strategy", "Follow-up Support"], popular: false, color: "#F97316" },
  ];

  const times = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"];

  const calDays = [
    [29, 30, 1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10, 11, 12],
    [13, 14, 15, 16, 17, 18, 19],
    [20, 21, 22, 23, 24, 25, 26],
    [27, 28, 29, 30, 31, 1, 2],
  ];

  const hasAvail = [1, 8, 9, 15, 22, 23, 29, 30];

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="cs-desktop-only"><DesktopHeader navigate={navigate} /></div>
      <div className="cs-mobile-only"><MobileHeader back="expert-profile" navigate={navigate} /></div>

      {/* Breadcrumb */}
      <div className="cs-page-px cs-desktop-only" style={{ padding: "10px 0", display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#6B7280" }}>
        <span style={{ cursor: "pointer", color: "#4F46E5" }} onClick={() => navigate("expert-profile")}>Home</span>
        <span>›</span><span style={{ cursor: "pointer", color: "#4F46E5" }} onClick={() => navigate("expert-profile")}>Experts</span>
        <span>›</span><span style={{ cursor: "pointer", color: "#4F46E5" }} onClick={() => navigate("expert-profile")}>Priya Sharma</span>
        <span>›</span><span style={{ color: "#111827", fontWeight: 500 }}>Book Session</span>
      </div>

      <div className="cs-page-px cs-book-grid" style={{ maxWidth: 1200, margin: "0 auto", paddingTop: 16, paddingBottom: 40 }}>
        {/* MAIN */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <button onClick={() => navigate("expert-profile")} className="cs-desktop-only" style={{ width: 32, height: 32, borderRadius: "50%", border: "1.5px solid #E5E7EB", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7" /></svg>
            </button>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: "#111827", margin: 0 }}>
              Book Your <span style={{ color: "#4F46E5" }}>1:1</span> Session with Priya
            </h1>
          </div>
          <p className="cs-ml-44" style={{ fontSize: 13, color: "#6B7280", margin: "0 0 16px 0" }}>Select a session type, choose a time and tell Priya what you'd like help with.</p>

          <div className="cs-feature-row cs-ml-44" style={{ marginBottom: 24 }}>
            {[
              { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", title: "Secure Booking", sub: "Easy cancellation" },
              { icon: "M13 10V3L4 14h7v7l9-11h-7z", title: "Quick Response", sub: "Usually replies in < 1 hour" },
              { icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", title: "Private & Confidential", sub: "Your privacy is our priority" },
            ].map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.8"><path d={f.icon} /></svg>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{f.title}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF" }}>{f.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="cs-cols2-20">
            {/* Session Types */}
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 12 }}>
                <span style={{ color: "#4F46E5", marginRight: 8 }}>1.</span>Choose Session Type
              </h3>
              {sessionTypes.map((s, i) => (
                <div key={i} onClick={() => setSelectedSession(i)} style={{
                  border: `2px solid ${selectedSession === i ? s.color : "#E5E7EB"}`,
                  borderRadius: 14, padding: 16, marginBottom: 12, cursor: "pointer",
                  background: selectedSession === i ? s.color + "08" : "#fff",
                  position: "relative"
                }}>
                  {s.popular && <span style={{ position: "absolute", top: 12, right: 12, background: "#FEF3C7", color: "#92400E", fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20 }}>🏠 Most Popular</span>}
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ textAlign: "center", color: s.color }}>
                      <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1 }}>{s.mins}</div>
                      <div style={{ fontSize: 10, fontWeight: 600 }}>mins</div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#111827", marginBottom: 4 }}>{s.title}</div>
                      <p style={{ fontSize: 12, color: "#6B7280", margin: "0 0 8px", lineHeight: 1.5 }}>{s.desc}</p>
                      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                        {s.features.map(f => (
                          <span key={f} style={{ fontSize: 11, color: "#6B7280", display: "flex", alignItems: "center", gap: 3 }}>
                            <span style={{ color: s.color }}>•</span> {f}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.price}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>for {s.mins} mins</div>
                    </div>
                  </div>
                  <div style={{ position: "absolute", top: 16, right: 16 }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${selectedSession === i ? s.color : "#D1D5DB"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {selectedSession === i && <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.color }} />}
                    </div>
                  </div>
                </div>
              ))}

              {/* What to help */}
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: "20px 0 8px" }}>
                <span style={{ color: "#4F46E5", marginRight: 8 }}>3.</span>What would you like help with? <span style={{ color: "#9CA3AF", fontSize: 12, fontWeight: 400 }}>(Optional)</span>
              </h3>
              <p style={{ fontSize: 12, color: "#6B7280", margin: "0 0 8px" }}>This helps Priya prepare better for your session.</p>
              <textarea placeholder="Briefly describe your goal or the challenge you're facing..." style={{
                width: "100%", height: 90, border: "1.5px solid #E5E7EB", borderRadius: 10, padding: 12,
                fontSize: 13, color: "#374151", resize: "none", outline: "none", boxSizing: "border-box", fontFamily: "inherit"
              }} />
              <div style={{ textAlign: "right", fontSize: 11, color: "#9CA3AF" }}>0/500</div>
            </div>

            {/* Calendar */}
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 12 }}>
                <span style={{ color: "#4F46E5", marginRight: 8 }}>2.</span>Select Date & Time
              </h3>
              <div style={{ background: "#fff", borderRadius: 14, padding: 16, border: "1px solid #E5E7EB", marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: "#111827" }}>May 2024</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    {["M","Tu","W","Th","F","Sa","Su"].map(d => null)}
                    <button style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid #E5E7EB", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
                    </button>
                    <button style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid #E5E7EB", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
                    </button>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, textAlign: "center" }}>
                  {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => (
                    <div key={d} style={{ fontSize: 11, color: "#9CA3AF", padding: "4px 0", fontWeight: 600 }}>{d}</div>
                  ))}
                  {calDays.flat().map((day, i) => {
                    const isCurrentMonth = !(i < 2 || i > 30);
                    const isSelected = day === selectedDate && isCurrentMonth;
                    const hasA = hasAvail.includes(day);
                    return (
                      <div key={i} onClick={() => isCurrentMonth && setSelectedDate(day)} style={{
                        padding: "6px 2px", borderRadius: 8, cursor: isCurrentMonth ? "pointer" : "default",
                        background: isSelected ? "#4F46E5" : "transparent",
                        color: isSelected ? "#fff" : isCurrentMonth ? "#111827" : "#D1D5DB",
                        fontSize: 13, fontWeight: isSelected ? 700 : 400, position: "relative"
                      }}>
                        {day}
                        {hasA && !isSelected && isCurrentMonth && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#4F46E5", margin: "0 auto", marginTop: 1 }} />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              <div style={{ background: "#fff", borderRadius: 14, padding: 16, border: "1px solid #E5E7EB" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <span style={{ fontWeight: 600, fontSize: 13, color: "#111827" }}>Available Time Slots</span>
                  <span style={{ fontSize: 11, color: "#9CA3AF" }}>(IST)</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                  {times.map(t => (
                    <button key={t} onClick={() => setSelectedTime(t)} style={{
                      padding: "8px 4px", borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: "pointer",
                      border: `1.5px solid ${selectedTime === t ? "#4F46E5" : "#E5E7EB"}`,
                      background: selectedTime === t ? "#4F46E5" : "#fff",
                      color: selectedTime === t ? "#fff" : "#374151"
                    }}>{t}</button>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12, fontSize: 11, color: "#6B7280" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  All times are shown in India Standard Time (IST)
                </div>
              </div>
            </div>
          </div>

          {/* Security Note */}
          <div className="cs-security-bar" style={{ background: "#EEF2FF", borderRadius: 10, padding: "12px 16px", marginTop: 20 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Your session is 100% secure and private.</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>You can reschedule or cancel up to 4 hours before the session.</div>
            </div>
            <button className="cs-pay-btn" style={{ padding: "10px 24px", background: "#2563EB", border: "none", borderRadius: 10, color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
              Continue to Payment →
            </button>
            <div style={{ fontSize: 11, color: "#6B7280", display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
              You won't be charged yet
            </div>
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="cs-sidebar-sticky">
          <div style={{ background: "#fff", borderRadius: 16, padding: 20, border: "1px solid #E5E7EB", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: "0 0 16px" }}>Your Booking Summary</h3>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, padding: "12px", background: "#F9FAFB", borderRadius: 10 }}>
              <Avatar size={52} initials="PS" bg="#D97706" online={false} />
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ fontWeight: 700, fontSize: 15, color: "#111827" }}>Priya Sharma</span>
                  <VerifiedBadge />
                </div>
                <div style={{ fontSize: 12, color: "#6B7280" }}>Career Coach & Interview Expert</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                  <Stars rating={4.9} size={11} />
                  <span style={{ fontSize: 11, color: "#6B7280" }}>4.9 (1,284 reviews)</span>
                </div>
              </div>
            </div>

            {[
              { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", label: "Session Type", value: sessionTypes[selectedSession].title },
              { icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", label: "Date", value: `Wed, ${selectedDate} May 2024` },
              { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", label: "Time", value: `${selectedTime} – ${selectedTime.replace("AM","").replace("PM","")}+0:30 (IST)` },
              { icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", label: "Duration", value: `${sessionTypes[selectedSession].mins} Minutes` },
              { icon: "M15 10l4.553-2.069A1 1 0 0121 8.876V15.124a1 1 0 01-1.447.894L15 14M3 8h12a2 2 0 012 2v4a2 2 0 01-2 2H3a2 2 0 01-2-2V10a2 2 0 012-2z", label: "Session Mode", value: "1:1 Video Call" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 14 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                  <path d={item.icon} />
                </svg>
                <div>
                  <div style={{ fontSize: 11, color: "#9CA3AF" }}>{item.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{item.value}</div>
                </div>
              </div>
            ))}

            <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 14, marginTop: 4 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>Session Fee</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>Inclusive of all taxes</div>
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>{sessionTypes[selectedSession].price}</div>
              </div>
            </div>

            <div style={{ background: "#ECFDF5", borderRadius: 10, padding: 12, marginTop: 14, display: "flex", gap: 8, alignItems: "flex-start" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="1.8" style={{ flexShrink: 0, marginTop: 1 }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#16A34A" }}>100% Safe & Secure</div>
                <div style={{ fontSize: 11, color: "#374151" }}>Your payment is protected with bank-level security.</div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 12, alignItems: "center", justifyContent: "center" }}>
              {["PCI DSS", "SSL Secure", "Razorpay Secured"].map(b => (
                <div key={b} style={{ fontSize: 10, color: "#6B7280", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 6, padding: "4px 8px", fontWeight: 600 }}>{b}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("expert-profile");

  const navigate = (p) => setPage(p);

  return (
    <div style={{ maxWidth: page === "transactions" || page === "profile" ? 430 : "100%", margin: "0 auto", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <GlobalStyles />
      {page === "transactions" && <TransactionsPage navigate={navigate} />}
      {page === "profile" && <PublicProfilePage navigate={navigate} />}
      {page === "expert-profile" && <ExpertProfilePage navigate={navigate} />}
      {page === "book-session" && <BookSessionPage navigate={navigate} />}
    </div>
  );
}
