import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const investigateMessage = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/investigate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message,
          url: url.trim() || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : data.detail?.[0]?.msg || "Investigation failed"
        );
      }

      setResult(data.investigation_results.ai_analysis);

    } catch (err) {
      setError(err.message || "Unable to connect to the backend.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskClass = (risk) => {
    if (risk?.includes("High")) return "high";
    if (risk?.includes("Medium")) return "medium";
    if (risk?.includes("Low")) return "low";
    return "neutral";
  };

  return (
    <div className="app-container">

      <header className="navbar">
        <h2>🛡️ Cyber LOCK</h2>

        <div className="navbar-right">
          <span>AI-Powered Security Assistant</span>

          <button
            className="admin-toggle"
            onClick={() => setIsAdmin(!isAdmin)}
          >
            {isAdmin ? "👤 User View" : "🔐 Admin View"}
          </button>
        </div>
      </header>

      <main className="main-content">

        <section className="hero">
          <h1>Better Cyber Safe Than Sorry!!!</h1>

          <p>
            Analyze suspicious messages and URLs using AI to identify
            potential cybersecurity threats.
          </p>
        </section>

        <section className="analysis-card">

          <h2>Investigate a Message</h2>

          <p className="subtitle">
            Paste a suspicious message and optionally provide its URL.
          </p>

          <form onSubmit={investigateMessage}>

            <label>Suspicious Message</label>

            <textarea
              placeholder="Example: Your bank account is blocked. Verify your password immediately..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              minLength={5}
              maxLength={2000}
              required
            />

            <label>Website URL (Optional)</label>

            <input
              type="text"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Analyzing with AI..." : "🔍 Investigate Now"}
            </button>

          </form>

          {error && (
            <div className="error-box">
              {error}
            </div>
          )}

        </section>

        {result && (

          <section className="results-section">

            <h2>AI Investigation Results</h2>

            <div className="overall-card">

              <h3>SECURITY RISK LEVEL</h3>

              <div className={`risk-badge ${getRiskClass(result.risk_level)}`}>
                {result.risk_level}
              </div>

              <h3>Threat Type</h3>
              <p>{result.threat_type}</p>

              <h3>Summary</h3>
              <p>{result.summary}</p>

            </div>

            <div className="investigation-status">
              🛡️ AI investigation completed successfully.
            </div>

            {/* Administrator-only technical details */}

            {isAdmin && (

              <div className="admin-panel">

                <h2>🔐 Administrator Dashboard</h2>

                <p className="admin-description">
                  Technical details of the AI agent's investigation
                  and tool execution.
                </p>

                <h3>🤖 Agent Investigation Activity</h3>

                {result.tools_used?.length > 0 ? (

                  <>
                    <p className="agent-status">
                      ✓ Executed {result.tools_used.length} tool(s).
                    </p>

                    {result.tool_results?.map((tool, index) => (

                      <div className="tool-result" key={index}>

                        <h4>Tool: {tool.tool}</h4>

                        {/* Message Indicator Extraction Tool */}

                        {tool.tool === "extract_message_indicators" && (

                          <>
                            <p>
                              Status: {tool.result.extraction_status}
                            </p>

                            <h4>📧 Extracted Email Addresses</h4>

                            {tool.result.email_addresses?.length > 0 ? (
                              <ul>
                                {tool.result.email_addresses.map((email, i) => (
                                  <li key={i}>{email}</li>
                                ))}
                              </ul>
                            ) : (
                              <p>No email addresses detected.</p>
                            )}

                            <h4>📞 Extracted Phone Numbers</h4>

                            {tool.result.phone_numbers?.length > 0 ? (
                              <ul>
                                {tool.result.phone_numbers.map((phone, i) => (
                                  <li key={i}>{phone}</li>
                                ))}
                              </ul>
                            ) : (
                              <p>No phone numbers detected.</p>
                            )}

                            <h4>🔗 Extracted URLs</h4>

                            {tool.result.urls?.length > 0 ? (
                              <ul>
                                {tool.result.urls.map((item, i) => (
                                  <li key={i}>{item}</li>
                                ))}
                              </ul>
                            ) : (
                              <p>No URLs detected inside the message.</p>
                            )}
                          </>

                        )}

                        {/* URL Inspection Tool */}

                        {tool.tool === "inspect_url" && (

                          <>
                            <p>
                              Status: {tool.result.inspection_status}
                            </p>

                            {tool.result.hostname && (
                              <>
                                <p>
                                  Hostname: {tool.result.hostname}
                                </p>

                                <p>
                                  Protocol: {tool.result.scheme?.toUpperCase()}
                                </p>

                                <p>
                                  HTTPS Enabled: {tool.result.is_https ? "Yes" : "No"}
                                </p>

                                <p>
                                  IP Address Detected: {tool.result.is_ip_address ? "Yes" : "No"}
                                </p>

                                <p>
                                  IP Version: {tool.result.ip_version ?? "Not applicable"}
                                </p>

                                <p>
                                  Contains Username: {tool.result.contains_username ? "Yes" : "No"}
                                </p>

                                <p>
                                  Contains Password: {tool.result.contains_password ? "Yes" : "No"}
                                </p>

                                <p>
                                  Contains Port: {tool.result.contains_port ? "Yes" : "No"}
                                </p>

                                <p>
                                  Port: {tool.result.port ?? "Not specified"}
                                </p>

                                <p>
                                  Contains Fragment: {tool.result.contains_fragment ? "Yes" : "No"}
                                </p>
                              </>
                            )}
                          </>

                        )}

                      </div>

                    ))}

                  </>

                ) : (

                  <p>No tools were executed during this investigation.</p>

                )}

              </div>

            )}

            <div className="result-grid">

              <div className="result-card">

                <h3>🔎 Detected Indicators</h3>

                {result.indicators?.length > 0 ? (
                  <ul>
                    {result.indicators.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No specific indicators identified.</p>
                )}

              </div>

              <div className="result-card">

                <h3>🧠 AI Reasoning</h3>
                <p>{result.reasoning}</p>

              </div>

              <div className="result-card">

                <h3>🛡️ Recommended Actions</h3>

                {result.recommended_actions?.length > 0 ? (
                  <ul>
                    {result.recommended_actions.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No recommendations provided.</p>
                )}

              </div>

            </div>

          </section>

        )}

      </main>

      <footer>
        AI Cybersecurity Guardian | Security Awareness Assistant
      </footer>

    </div>
  );
}

export default App;