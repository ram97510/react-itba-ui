
import React, { useEffect } from "react";

// import "./ssr.css";

export default function SSR({ showButtons }) {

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

    //   const scriptElements = doc.getElementsByTagName("script");
    //   const jsUrls = Array.from(scriptElements)
    //     .map((script) => script.getAttribute("src"))
    //     .filter((src) => src && src.endsWith(".js"));

    //   for (const jsUrl of jsUrls) {
    //     const jsResponse = await fetch(new URL(jsUrl, response.url)); 
    //     const jsCode = await jsResponse.text();
    //     const scriptElement = document.createElement("script");
    //     scriptElement.innerHTML = jsCode;
    //     scriptElement.async = true;
    //     document.body.appendChild(scriptElement);
    //     console.log(`Retrieved JS file: ${jsUrl}`);
    //   }

    // var scriptFour = document.createElement('script');
    // scriptFour.src = 'https://cdn.ckbox.io/CKBox/2.4.0/ckbox.js';
    // document.body.appendChild(scriptFour);

    //   var scriptOne = document.createElement('script');
    //     scriptOne.src = 'http://localhost:8000/build/ckeditor.js';
        
    //     document.body.appendChild(scriptOne);

        // var scriptTwo = document.createElement('script');
        // scriptTwo.src = 'http://localhost:8000/sample/configuration-dialog/configuration-dialog.js';
        // // scriptTwo.async = true;
        // document.head.appendChild(scriptTwo);

        // var scriptThree = document.createElement('script');
        // scriptThree.src = 'http://localhost:8000/sample/script.js';
        // document.body.appendChild(scriptThree);
        
        const script1 = document.createElement('script');
    script1.src = "https://cdn.ckbox.io/CKBox/2.4.0/ckbox.js";
    script1.async = true;

    // const script2 = document.createElement('script');
    // script2.src = "/build/ckeditor.js";
    // script2.async = true;

    // const script3 = document.createElement('script');
    // script3.src = "/sample/configuration-dialog/configuration-dialog.js";
    // script3.async = true;

    const script4 = document.createElement('script');
    script4.src = "/script.js";
    script4.async = true;

    document.head.appendChild(script1);
    // document.head.appendChild(script2);
    // document.head.appendChild(script3);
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

  const handleDigitalSignature = async () => {
    
    // const editorData = CKEDITOR.instances.editor.getData(); 
    // const editor = this.editor;

    // const data = editor.getData();
    
    await fetch('http://172.16.0.18:8000/api/pdf/from/html/render', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 

        html: "data"

       }),
    })
    .then(response => {
      if (response.ok) {
        console.log("Data submitted successfully!");
      } else {
        console.error("Failed to submit data.");
      }
    })
    .catch(error => {
      console.error("Error submitting data:", error);
    });
  };

  return (
    <div>
 
      <div id="Div">
        <div id="myDiv"></div>

        {showButtons && (
                <div className="form-container">
                </div>
            )}
      </div>

  </div>
  );
}


//   return (
//     <div>
 
//       <div id="Div">
//         <div id="myDiv"></div>

//         {showButtons && (
//                 <div className="form-container">
//                     <div className="button-group">
//                         <button type="button">Email to Customer</button>
//                         <button type="button">Digital Signature</button>
//                         <button type="submit">Approval</button>
//                     </div>
//                 </div>
//             )}
//       </div>

//   </div>
//   );
// }

