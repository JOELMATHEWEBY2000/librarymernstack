import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "./IssuedBooks.css";

function Issues() {

const [members, setMembers] = useState([]);
const [books, setBooks] = useState([]);
const [issues, setIssues] = useState([]);

const [issueData, setIssueData] = useState({
memberId: "",
bookId: ""
});

useEffect(() => {
loadData();
loadIssues();
}, []);

const loadData = async () => {
try {
const membersRes = await API.get("/members");
const booksRes = await API.get("/books");


  setMembers(membersRes.data);
  setBooks(booksRes.data);
} catch (error) {
  console.log(error);
}


};

const loadIssues = async () => {
try {
const res = await API.get("/issues");
setIssues(res.data);
} catch (error) {
console.log(error);
}
};

const issueBook = async (e) => {
e.preventDefault();


try {
  await API.post("/issues", issueData);

  alert("Book Issued");

  setIssueData({
    memberId: "",
    bookId: ""
  });

  loadIssues();
} catch (error) {
  alert(error.response?.data?.message);
}


};

const returnBook = async (id) => {
try {
await API.put(`/issues/return/${id}`);


  alert("Book Returned");

  loadIssues();
} catch (error) {
  console.log(error);
}


};

const deleteIssue = async (id) => {
if (!window.confirm("Delete this issue record?")) {
return;
}


try {
  await API.delete(`/issues/${id}`);
  loadIssues();
} catch (error) {
  console.log(error);
}


};

return (
<> <Navbar />


  <div className="container mt-4">

    <h2>Issue Book</h2>

    <form onSubmit={issueBook} className="mb-5">

      <label>Select Member</label>

      <select
        className="form-control mb-3"
        value={issueData.memberId}
        onChange={(e) =>
          setIssueData({
            ...issueData,
            memberId: e.target.value
          })
        }
      >
        <option value="">
          Choose Member
        </option>

        {members.map((member) => (
          <option
            key={member._id}
            value={member._id}
          >
            {member.name}
          </option>
        ))}
      </select>

      <label>Select Book</label>

      <select
        className="form-control mb-3"
        value={issueData.bookId}
        onChange={(e) =>
          setIssueData({
            ...issueData,
            bookId: e.target.value
          })
        }
      >
        <option value="">
          Choose Book
        </option>

        {books.map((book) => (
          <option
            key={book._id}
            value={book._id}
          >
            {book.title}
          </option>
        ))}
      </select>

      <button className="btn btn-primary">
        Issue Book
      </button>

    </form>

    <h2>Issued Books</h2>

    <table className="table table-bordered">

      <thead>
        <tr>
          <th>Member</th>
          <th>Book</th>
          <th>Issue Date</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

        {issues.map((issue) => (

          <tr key={issue._id}>

            <td>{issue.member?.name}</td>

            <td>{issue.book?.title}</td>

            <td>
              {new Date(
                issue.issueDate
              ).toLocaleDateString()}
            </td>

            <td>{issue.status}</td>

            <td>

              {issue.status === "Issued" ? (
                <button
                  className="btn btn-success btn-sm"
                  onClick={() =>
                    returnBook(issue._id)
                  }
                >
                  Return
                </button>
              ) : (
                <span>Returned</span>
              )}

              <button
                className="btn btn-danger btn-sm ms-2"
                onClick={() =>
                  deleteIssue(issue._id)
                }
              >
                Delete
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>
</>

);
}

export default Issues;
