import { useEffect, useState } from "react";
import axios from "axios";
import DoctorList from "./components/DoctorList";
import DoctorForm from "./components/DoctorForm";
function App() {

  const [doctors, setDoctors] = useState([]);

  useEffect(() => {                                            /*useEffect It runs code automatically.*/ 
    axios.get("http://127.0.0.1:8000/api/doctors/")           /*get request to this 8000*/
      .then(response => {
        setDoctors(response.data);                          /*response is stored in react state*/
      })
      .catch(error => {
        console.log(error);
      });
  }, []);                                                            /* this [] mean Run ONLY once*/

const addDoctorToList = (newDoctor) => {/**Add new doctor into doctors state */
  setDoctors([...doctors, newDoctor]);
};

const deleteDoctor = (id) => {

  axios.delete(
    `http://127.0.0.1:8000/api/doctors/${id}/`
  )

  .then(() => {

    setDoctors(
      doctors.filter((doctor) => doctor.id !== id)
    );

  });

};


  return (

  <div className="container mt-5">

    <h1 className="text-center mb-5">
      Clinic System
    </h1>

    <DoctorForm addDoctorToList={addDoctorToList} />

    <DoctorList
      doctors={doctors}
      deleteDoctor={deleteDoctor}
    />

  </div>

);
}

export default App;