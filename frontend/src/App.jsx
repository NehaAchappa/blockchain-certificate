import { useState } from "react";
import { ethers } from "ethers";

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const abi = [
  "function issueCertificate(string certId, string name, string course, string institution, string date) public",
  "function verifyCertificate(string certId) public view returns (string,string,string,string,bool)"
];

function App() {
  const [account, setAccount] = useState("");
  const [certId, setCertId] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [institution, setInstitution] = useState("");
  const [date, setDate] = useState("");
  const [verifyId, setVerifyId] = useState("");
  const [result, setResult] = useState(null);

  async function connectWallet() {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    setAccount(accounts[0]);
  }

  async function getContract() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    return new ethers.Contract(contractAddress, abi, signer);
  }

  async function issueCertificate() {
    try {
      const contract = await getContract();

      const tx = await contract.issueCertificate(
        certId.trim(),
        name,
        course,
        institution,
        date
      );

      await tx.wait();
      alert("Certificate issued successfully");
    } catch (error) {
      console.log(error);
      alert("Issue certificate failed");
    }
  }

  async function verifyCertificate() {
    try {
      const contract = await getContract();

      const data = await contract.verifyCertificate(verifyId.trim());

      setResult({
        name: data[0],
        course: data[1],
        institution: data[2],
        issueDate: data[3],
        isValid: data[4],
      });
    } catch (error) {
      console.log(error);
      alert("Verify certificate failed");
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px", color: "white" }}>
      <h1>Blockchain Certificate Verification</h1>

      <button onClick={connectWallet}>Connect MetaMask</button>
      <p>{account}</p>

      <h2>Issue Certificate</h2>

      <input placeholder="Certificate ID" value={certId} onChange={(e) => setCertId(e.target.value)} /><br />
      <input placeholder="Student Name" value={name} onChange={(e) => setName(e.target.value)} /><br />
      <input placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} /><br />
      <input placeholder="Institution" value={institution} onChange={(e) => setInstitution(e.target.value)} /><br />
      <input placeholder="Issue Date" value={date} onChange={(e) => setDate(e.target.value)} /><br />

      <button onClick={issueCertificate}>Issue Certificate</button>

      <h2>Verify Certificate</h2>

      <input placeholder="Enter Certificate ID" value={verifyId} onChange={(e) => setVerifyId(e.target.value)} /><br />
      <button onClick={verifyCertificate}>Verify Certificate</button>

      {result && (
        <div style={{ marginTop: "20px", border: "2px solid white", padding: "15px" }}>
          <h2>{result.isValid ? "Valid Certificate ✅" : "Invalid Certificate ❌"}</h2>
          <p><b>Name:</b> {result.name}</p>
          <p><b>Course:</b> {result.course}</p>
          <p><b>Institution:</b> {result.institution}</p>
          <p><b>Issue Date:</b> {result.issueDate}</p>
        </div>
      )}
    </div>
  );
}

export default App;