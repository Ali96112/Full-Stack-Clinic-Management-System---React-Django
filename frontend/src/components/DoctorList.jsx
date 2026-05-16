import DoctorCard from "./DoctorCard";

function DoctorList({ doctors, deleteDoctor }) {

  return (
    <div>

      {doctors.map((doctor) => (

        <DoctorCard
            key={doctor.id}
            doctor={doctor}
            deleteDoctor={deleteDoctor}
            />

      ))}

    </div>
  );

}

export default DoctorList;