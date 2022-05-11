import "./intro.scss";


export default function Intro() {
  

  return (
    <div className="intro" id="intro">
      <div className="left">
        <div className="imageContainer">
          <img src="assets/my.png" alt="" />
        </div>
      </div>
      <div className="right">
      <div className="wrapper">
          <h2>Hi There, I'm</h2>
          <h1>Kritesh Sharma</h1>
          <h3>
            Computer Science Engineer 
            </h3>
            <h4> specialized in Artificial Intelligence
                and Machine Learning</h4>
        </div>
        <a href="#portfolio">
          <img src="assets/down.png" alt="" />
        </a>
      </div>
    </div>
  );
}
