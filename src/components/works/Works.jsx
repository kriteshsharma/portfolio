import "./works.scss"

export default function works() {

  const data = [
    {
      id: 1,
      name: "High Radius",
      title: "Student Trainee",
        icon: "assets/HRC.jpg",
      
      desc:
        "Created a AI Enabled FinTech B2B Invoice Management Application",
    },
    {
      id: 2,
      name: "Feynn Labs",
      title: "Machine Learning Intern",
     
        icon: "assets/FYN.jpg",
      
      desc:
        "Analyzed the data of Online Property Rental and Real Estate listing (Residential) ",
      featured: true,
    },
    {
      id: 3,
      name: "Persistent",
      title: "Student Trainee",
      
        icon: "assets/PST.png",
      
      desc:
        "Learned Core Java and Operating Systems through martian program scoring 85%.",
    },
  ];



  return (
    <div className="works" id="works">
      <h1>Work Experience</h1>
      <div className="container">
        {data.map(d=>(
        <div className={d.featured ? "card featured" : "card"}>
          <div className="top">
            <img src={d.icon}  className="right" alt="" />
          </div>
          <div className="center">
            {d.desc} 
          </div>
          <div className="bottom">
            <h3>{d.name}</h3>
            <h4>{d.title}</h4>
          </div>
        </div>
        ))}
      </div>
    </div>
  );
}
