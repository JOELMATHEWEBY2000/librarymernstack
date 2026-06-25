import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    books: 0,
    members: 0,
    issued: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const booksRes = await API.get("/books");
      const issuesRes = await API.get("/issues");
      const membersRes = await API.get("/members");

      setStats({
        books: booksRes.data.length,
        members: membersRes.data.length,
        issued: issuesRes.data.length
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
  <>
    <Navbar />

    <div className="dashboard-container">
      <h2 className="dashboard-title">
        Library Dashboard
      </h2>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="stat-card books-card">
            <h4>
              📚 Total Books
            </h4>
            <h2>{stats.books}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-card members-card">
            <h4>
              👥 Total Members
            </h4>
            <h2>{stats.members}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-card issued-card">
            <h4>
              📖 Issued Books
            </h4>
            <h2>{stats.issued}</h2>
          </div>
        </div>

      </div>
    </div>
  </>
);
}

export default Dashboard;