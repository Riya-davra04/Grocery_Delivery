import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import toast from "react-hot-toast";

const Contact = () => {
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <div
      style={{
        minHeight: "90vh",
        backgroundColor: "#f8f9fa",
        padding: "50px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "40px",
          maxWidth: "800px",
          width: "100%",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "28px",
            fontWeight: "600",
            color: "#2e7d32",
            marginBottom: "10px",
          }}
        >
          Contact GreenStack
        </h2>
        <p
          style={{
            textAlign: "center",
            color: "#555",
            marginBottom: "30px",
          }}
        >
          We’re here to make grocery shopping easy and fresh!  
          Contact our support team for help with your orders, deliveries, or general questions.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "30px",
          }}
        >
          {/* Phone */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              background: "#f1f8e9",
              padding: "20px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
            onClick={() => handleCopy("+1 (212) 555-7890")}
          >
            <Phone color="#2e7d32" size={28} />
            <div>
              <h4 style={{ margin: 0, color: "#2e7d32" }}>Call Us</h4>
              <p style={{ margin: 0 }}>+1 (212) 555-7890</p>
            </div>
          </div>

          {/* Email */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              background: "#e8f5e9",
              padding: "20px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
            onClick={() => handleCopy("support@greenstack.com")}
          >
            <Mail color="#2e7d32" size={28} />
            <div>
              <h4 style={{ margin: 0, color: "#2e7d32" }}>Email Us</h4>
              <p style={{ margin: 0 }}>support@greenstack.com</p>
            </div>
          </div>

          {/* Address */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              background: "#f1f8e9",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <MapPin color="#2e7d32" size={28} />
            <div>
              <h4 style={{ margin: 0, color: "#2e7d32" }}>Visit Us</h4>
              <p style={{ margin: 0 }}>
                GreenStack Headquarters<br />
                125 Market Street, Manhattan,<br />
                New York, NY 10038, USA
              </p>
            </div>
          </div>

          {/* Hours */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              background: "#e8f5e9",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <Clock color="#2e7d32" size={28} />
            <div>
              <h4 style={{ margin: 0, color: "#2e7d32" }}>Working Hours</h4>
              <p style={{ margin: 0 }}>Mon – Sun: 7 AM – 9 PM</p>
            </div>
          </div>
        </div>

        <p
          style={{
            textAlign: "center",
            color: "#555",
            marginTop: "30px",
            fontSize: "15px",
          }}
        >
          Need quick help? Visit our FAQ section or chat with us live.
        </p>
      </div>
    </div>
  );
};

export default Contact;
