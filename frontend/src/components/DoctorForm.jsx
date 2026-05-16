import { useState } from "react";
import axios from "axios"; /* send request from react */

function DoctorForm({ addDoctorToList }){

  const [name, setName] = useState("");  /* setName is a function that just update name  and then it render this specic name*/
  const [specialization, setSpecialization] = useState("");
  const [phone, setPhone] = useState("");

  const addDoctor = () => {
  axios.post(/**Send POST request  */
    "http://127.0.0.1:8000/api/doctors/", /**url well be sended to in django */
    {
      name: name,
      specialization: specialization, /** data parameters these are request.data in django */
      phone: phone
    }
  )

  .then((response) => {
  addDoctorToList(response.data);
  setName("");
  setSpecialization("");
  setPhone("");

})

  .catch((error) => {/**If request fails,run this code */
    console.log(error);
  });

};


  return (

  <div className="card p-4 mb-5 shadow">

    <h3 className="mb-4">
      Add Doctor
    </h3>

    <input
      type="text"
      placeholder="Doctor Name"
      className="form-control mb-3"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />

    <input
      type="text"
      placeholder="Specialization"
      className="form-control mb-3"
      value={specialization}
      onChange={(e) => setSpecialization(e.target.value)}
    />

    <input
      type="text"
      placeholder="Phone"
      className="form-control mb-3"
      value={phone}
      onChange={(e) => setPhone(e.target.value)}
    />

    <button
      className="btn btn-primary"
      onClick={addDoctor}
    >
      Add Doctor
    </button>

  </div>

);
}
export default DoctorForm;