
import { useState } from "react";
import "./App.css";

function App() {
  const [invoiceText, setInvoiceText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!invoiceText.trim()) return;

    alert("Invoice generation will be connected soon!");
  }

  return (
    <div className="app">
      <header className="header">
        <nav className="navbar">
          <a href="#" className="logo">
            DIME<span>BILL</span><i>.</i>
          </a>

          <a href="#invoice" className="nav-button">
            Create invoice <span>↗</span>
          </a>
        </nav>
      </header>

      <main className="hero" id="invoice">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="status-dot"></span>
            AI-POWERED INVOICING
          </span>

          <h1>
            Invoicing,
            <br />
            <span>without the hassle.</span>
          </h1>

          <p className="hero-description">
            Describe your work. Get a professional invoice.
            DimeBill turns your words into invoices, without
            complicated forms.
          </p>

          <form className="invoice-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <div>
                <span className="form-label">GET STARTED</span>
                <h2>Describe your invoice</h2>
              </div>

              <span className="ai-label">✦ AI ASSISTANT</span>
            </div>

            <textarea
              value={invoiceText}
              onChange={(event) => setInvoiceText(event.target.value)}
              placeholder={`Create an invoice for John Smith.

His email is john@example.com.

I developed a website for $800 and designed a logo for $200.

Use USD.`}
              rows={7}
            />

            <div className="form-footer">
              <span className="input-hint">
                Supports USD and PKR
              </span>

              <button
                type="submit"
                disabled={!invoiceText.trim()}
              >
                Generate invoice <span>→</span>
              </button>
            </div>
          </form>

          <p className="privacy-note">
            Review your invoice before saving or downloading it.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
