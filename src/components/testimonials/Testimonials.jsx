import "./testimonials.scss";


export default function Testimonials() {

  const data = [
    {
      id: 1,
      icon: "assets/twitter.png",
      desc:
        "Click Here to connect on Twitter",
    },
    {
      id: 2,
      icon: "assets/linkedin.png",
      desc:
        "Click Here to connect on LinkedIn  ",
      featured: true,
    },
    {
      id: 3,
      icon: "assets/git.png",
      desc:
        "Click Here to connect on Github",
    },
  ];



  return (
    <div className="testimonials" id="testimonials">
      <h1>Connect With Me</h1>
      <div className="container">
        {data.map(d=>(
        <div className={d.featured ? "card featured" : "card"}>
          <div className="top">
            <img src="assets/right-arrow.png" className="left" alt=""  />
            
            <img src={d.icon}  className="right" alt="" />
          </div>
          <div className="center">
            {d.desc} 
          </div>
          
        </div>
        ))}
      </div>
    </div>
  );
}
