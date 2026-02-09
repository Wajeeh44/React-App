import { useState } from "react";
import "./style.css";

export default function App() {
  const [submitted, setSubmitted] = useState(false);
  const googleScriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

  function Submit(e) {
    e.preventDefault();
    const formEle = document.querySelector("form");
    const formDatab = new FormData(formEle);
    formEle.reset();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    fetch(googleScriptUrl, {
      method: "POST",
      body: formDatab,
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }
  return (
    <div className="App">
      <h1>Contact Me form</h1>
      <h2>
        This demonstrates how to send data from a website form to Google sheet
        in React or Vanilla jS
      </h2>
      {submitted && <div className="success-message">Form Submitted Successfully!</div>}
      <div>
        <form className="form" onSubmit={(e) => Submit(e)}>
          <input placeholder="Your Name" name="Name" type="text" required />
          <input placeholder="Your Email" name="Email" type="email" required />
          <input placeholder="Your Message" name="Message" type="text" required />
          <input type="submit" value="Submit" />
        </form>
      </div>
    </div>
  );
}
