const Specialities = () => {
  const specialities = [
    { id: 1, option: "Cardiology", icon: "speciality/cardiology.png" },
    { id: 2, option: "Dermatology", icon: "speciality/dermatology.png" },
    { id: 3, option: "Pediatrics", icon: "speciality/pediatrics.png" },
    { id: 4, option: "Orthopedics", icon: "speciality/Orthopedics.png" },
    { id: 5, option: "Neurology", icon: "speciality/neurology.png" },
    { id: 6, option: "Ophthalmology", icon: "speciality/Ophthalmology.png" },
    { id: 7, option: "Psychiatry", icon: "speciality/Psychiatry.png" },
    {
      id: 8,
      option: "ENT (Ear, Nose, Throat)",
      icon: "speciality/sore-throat.png",
    },
    { id: 9, option: "General Surgery", icon: "speciality/surgery.png" },
    { id: 10, option: "Dentistry", icon: "speciality/dentist-chair.png" },
  ];
  return (
    <div className="flex flex-col my-20">
      <h2 className="text-3xl font-medium mt-20 mb-10 text-center">
        Specialities
      </h2>
      <div className="flex flex-wrap items-center justify-center gap-10">
        {specialities.map((speciality) => (
          <div
            key={speciality.id}
            className="flex flex-col justify-center items-center gap-5"
          >
            <div className="bg-white flex items-center justify-center p-3 w-20 h-20 rounded-full">
              <img
                src={speciality.icon}
                alt={speciality.option}
                className="w-12 h-12"
              />
            </div>
            <h2 className="font-medium">{speciality.option}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Specialities;
