import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";

function EditMember() {

const { id } = useParams();

const navigate = useNavigate();

const [member, setMember] = useState({
name: "",
email: "",
phone: ""
});

useEffect(() => {
loadMember();
}, []);

const loadMember = async () => {
try {
const res = await API.get(`/members/${id}`);
setMember(res.data);
} catch (error) {
console.log(error);
}
};

const handleChange = (e) => {
setMember({
...member,
[e.target.name]: e.target.value
});
};

const submit = async (e) => {
e.preventDefault();


try {
  await API.put(
    `/members/${id}`,
    member
  );

  alert("Member Updated Successfully");

  navigate("/members");

} catch (error) {
  console.log(error);
  alert(
    error.response?.data?.message ||
    "Failed to update member"
  );
}


};

return (
<> <Navbar />


  <div className="container mt-4">

    <div className="card shadow p-4">

      <h2 className="mb-4">
        Edit Member
      </h2>

      <form onSubmit={submit}>

        <div className="mb-3">
          <label className="form-label">
            Member Name
          </label>

          <input
            type="text"
            name="name"
            value={member.name}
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
            value={member.email}
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label">
            Phone Number
          </label>

          <input
            type="text"
            name="phone"
            value={member.phone}
            className="form-control"
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-warning"
        >
          Update Member
        </button>

      </form>

    </div>

  </div>
</>


);
}

export default EditMember;
