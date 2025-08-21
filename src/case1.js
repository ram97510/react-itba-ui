import React, { useState } from 'react';
import './case1.css';
import SSR from './ssr';

const Case1 = () => {
    const [input1, setInput1] = useState('');
    const [input2, setInput2] = useState('');
    const [dropdown1, setDropdown1] = useState('2023-2024'); 
    const [dropdown2, setDropdown2] = useState('');
    const [showSSR, setShowSSR] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
    const [apiResponse, setApiResponse] = useState('');


    // function setChannelSession() {
    //     sessionStorage.setItem('channelId', "556677");
    // }

    function generateUniqueId() {
        return Math.floor(100000 + Math.random() * 900000)
      }
      function setChannelSession() {
        const uniqueId = generateUniqueId();
        sessionStorage.setItem('channelId', uniqueId);
      }

    const handleDropdownChange = async (e) => {
        const selectedValue = e.target.value;
        setDropdown2(selectedValue);
        setLoading(true);

        try {
            let responseHtml = '';
            if (selectedValue === '144C') {
                responseHtml = await callApi1();
            } else if (selectedValue === 'new') {
                responseHtml = await callApi2();
            }
            setApiResponse(responseHtml);
        } catch (error) {
            console.error('Error calling API:', error);
        } finally {
            setLoading(false);
        }
    };

    const callApi1 = async () => {
        try {
            const response = await fetch('http://localhost:4000/Templateload1', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    panNo: input1,
                    aadhaarNo: input2,
                    year: dropdown1,
                }),
            });

            const responseData = await response.json();
            console.log('144C API response:', responseData);
            sessionStorage.setItem('setHtmlData', responseData.htmlresponse);
            return responseData.htmlresponse;
        } catch (error) {
            console.error('Error:', error);
            return '';
        }
    };

    const callApi2 = async () => {
        try {
            const response = await fetch('http://localhost:4000/Templateload2', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    panNo: input1,
                    aadhaarNo: input2,
                    year: dropdown1,
                }),
            });

            const responseData = await response.json();
            console.log('New API response:', responseData);
            sessionStorage.setItem('setHtmlData', responseData.htmlresponse);
            return responseData.htmlresponse;
        } catch (error) {
            console.error('Error:', error);
            return '';
        }
    };

    const handleSubmit = (e) => {
        setChannelSession();
        e.preventDefault();

        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1; 
        let dd = today.getDate();
        if (dd < 10) dd = '0' + dd;
        if (mm < 10) mm = '0' + mm;
        // const formattedToday = dd + '-' + mm + '-' + yyyy;
        const formattedToday = yyyy + '-' + mm + '-' + dd;

        console.log(formattedToday)
        // const data = {
        //     panNo: input1,
        //     template: dropdown2,
        //     aadhaar: input2,
        //     year: dropdown1
        // };

        const userData = JSON.parse(sessionStorage.getItem('user'));
        const cby = userData.username;

        const cid = sessionStorage.getItem('channelId');


        fetch('http://172.16.0.231:5050/inbox', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            // body: JSON.stringify(data)
            body: JSON.stringify({
                cid : cid,
                pan: input1,
                tn: dropdown2,     
                statustype: "Draft",    
                cdate: formattedToday,
                cby: cby,
                doc: apiResponse
                
            })
        })
        .then(response => response.json())
        .then(responseData => {
            // sessionStorage.setItem('setHtmlData', responseData.htmlresponse);
            setShowSSR(true);
        })
        .catch(error => {
            console.error('Error:', error);
            setShowSSR(true);
        })
    };

    const handleCancel = () => {
        setInput1('');
        setInput2('');
        setDropdown1('2023-2024'); 
        setDropdown2('');
        setShowSSR(false);
        setLoading(false); 
        setIsSubmitDisabled(false);
        window.location.reload();
    };

    return (
        <div>
            <form className="form-container" onSubmit={handleSubmit}>
                <div className="form-side">
                    <div className="form-group">
                        <label htmlFor="panNo">PAN no<span className="mandatory">*</span></label>
                        <input 
                            type="text" 
                            id="panNo"
                            value={input1} 
                            onChange={(e) => setInput1(e.target.value)}
                            placeholder='Enter PAN number' 
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Year</label>
                        <select 
                            id="year"
                            className="custom-select" 
                            value={dropdown1} 
                            onChange={(e) => setDropdown1(e.target.value)}
                        >
                            <option value="2020-2021">2020 - 2021</option>
                            <option value="2021-2022">2021 - 2022</option>
                            <option value="2022-2023">2022 - 2023</option>
                            <option value="2023-2024">2023 - 2024</option>
                        </select>
                    </div>
                </div>
                <div className="form-side">
                    <div className="form-group">
                        <label htmlFor="aadhaarNo">Aadhaar no</label>
                        <input 
                            type="text" 
                            id="aadhaarNo"
                            value={input2} 
                            onChange={(e) => setInput2(e.target.value)} 
                            placeholder='Enter aadhaar number' 
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="template">Template<span className="mandatory">*</span></label>
                        <select 
                            id="template"
                            className="custom-select" 
                            value={dropdown2} 
                            onChange={handleDropdownChange}
                            required
                        >
                            <option value="" disabled hidden>Select template</option>
                            <option value="144C">144C</option>
                            <option value="new">new</option>
                        </select>
                    </div>
                </div>
                <div className="button-group">
                    <button type="button" onClick={handleCancel}>Cancel</button>
                    <button type="submit" disabled={isSubmitDisabled}>Submit</button>
                </div>
            </form>
            {loading && (
                <div className="loading-spinner">
                    <div className="spinner"></div>
                </div>
            )}
            {showSSR && !loading && <SSR showButtons={showSSR} />}
        </div>
    );
};

export default Case1;
