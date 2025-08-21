import React, { useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import "./template.css";
export default function Template() {
    const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const response = await fetch("/ck-itba");
      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      const linkElements = doc.getElementsByTagName("link");
      const cssUrls = Array.from(linkElements)
        .map((link) => link.getAttribute("href"))
        .filter((href) => href && href.endsWith(".css"));

      for (const cssUrl of cssUrls) {
        const cssResponse = await fetch(new URL(cssUrl, response.url));
        const cssCode = await cssResponse.text();
        const styleElement = document.createElement("style");
        styleElement.innerHTML = cssCode;
        document.head.appendChild(styleElement);
        console.log(`Appended CSS file: ${cssUrl}`);
      }

      const script1 = document.createElement('script');
      script1.src = "https://cdn.ckbox.io/CKBox/2.4.0/ckbox.js";
      script1.async = true;

      const script4 = document.createElement('script');
      script4.src = "/script.js";
      script4.async = true;

      document.head.appendChild(script1);
      document.head.appendChild(script4);

      const myDiv = document.getElementById("myDiv");
      myDiv.innerHTML = html;
      console.log("Check 1");
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleBackClick = () => {
    navigate('/inbox');
    window.location.reload()
  };

  return (
    <div>
      {/* Back Button */}
      <button 
        onClick={handleBackClick} style={styles.backButton} >
            <i className='fas fa-arrow-left'></i>
        Back to all templates
      </button>
      
      <div id="Div">
        <div id="myDiv"></div>

        {/* {showButtons && ( */}
                <div className="form-container">
                    {/* <div className="button-group">
                        <button type="button">Email to Customer</button>
                        <button type="button" >Digital Signature</button>
                        <button type="submit">Approval</button>
                    </div> */}
                </div>
            {/* )} */}

      </div>
    </div>
  );
}

// CSS in JS style object
const styles = {
  backButton: {
    // position: 'absolute',
    top: '50px',
    left: '10px',
    backgroundColor: 'transparent',
    border: 'none',
    // fontSize: '24px',
    cursor: 'pointer',
    // zIndex: 1000,
  },
};

