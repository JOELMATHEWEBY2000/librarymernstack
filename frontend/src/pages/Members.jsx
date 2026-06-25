import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "./Members.css";

function Members() {
const [members, setMembers] = useState([]);

const [form, setForm] = useState({
name: "",
email: "",
phone: ""
});

useEffect(() => {
loadMembers();
}, []);

const loadMembers = async () => {
try {
const res = await API.get("/members");
setMembers(res.data);
} catch (error) {
console.log(error);
}
};

const handleChange = (e) => {
setForm({
...form,
[e.target.name]: e.target.value
});
};

const addMember = async (e) => {
e.preventDefault();


try {
  await API.post("/members", form);

  alert("Member Added Successfully");

  setForm({
    name: "",
    email: "",
    phone: ""
  });

  loadMembers();

} catch (error) {
  console.log(error);
}


};

const deleteMember = async (id) => {
if (!window.confirm("Delete Member?")) {
return;
}


try {
  await API.delete(`/members/${id}`);
  loadMembers();
} catch (error) {
  console.log(error);
}

};

return (
<> <Navbar />


  <div className="container mt-4 members-container">

    <h2 className="members-title">
      Members
    </h2>

    <div className="card p-4 mb-4 member-card">

      <h4 className="mb-3">
        Add Member
      </h4>

      <form onSubmit={addMember}>

        <div className="mb-3">
          <label className="form-label">
            Member Name
          </label>

          <input
            type="text"
            name="name"
            value={form.name}
            placeholder="Enter member name"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="Enter email"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Phone Number
          </label>

          <input
            type="text"
            name="phone"
            value={form.phone}
            placeholder="Enter phone number"
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-success"
        >
          Add Member
        </button>

      </form>

    </div>

    <table className="table table-bordered members-table">

      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

        {members.length > 0 ? (

          members.map((member) => (

            <tr key={member._id}>

              <td>{member.name}</td>

              <td>{member.email}</td>

              <td>{member.phone}</td>

              <td>

                <Link
                to={`/members/edit/${member._id}`}
                className="btn btn-warning btn-sm me-2"
                >
                  Edit
                  </Link>

                <button
                  className="btn btn-danger btn-sm delete-btn"
                  onClick={() =>
                    deleteMember(member._id)
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))

        ) : (

          <tr>
            <td
              colSpan="4"
              className="text-center"
            >
              No Members Found
            </td>
          </tr>

        )}

      </tbody>

    </table>

  </div>
</>


);
}

export default Members;
