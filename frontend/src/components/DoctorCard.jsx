function DoctorCard({ doctor, deleteDoctor }) {

 return (

  <div className="card p-3 mb-3 shadow-sm">

    <h4>{doctor.name}</h4>

    <p>
      <strong>Specialization:</strong>
      {doctor.specialization}
    </p>

    <p>
      <strong>Phone:</strong>
      {doctor.phone}
    </p>

    <button
      className="btn btn-danger"
      onClick={() => deleteDoctor(doctor.id)}
    >
      Delete
    </button>

  </div>

);
}

export default DoctorCard;