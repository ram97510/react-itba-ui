// import React from 'react';
// import { Table, Container } from 'react-bootstrap';
import { Table, Container, InputGroup, FormControl } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';

import './inbox.css'; 

const Inbox = () => {

  const [templates, setTemplates] = useState([]);
  
  const navigate = useNavigate();

  // const handledraft = () => {
  //   window.location.reload()
  //   navigate('/template');
  // }
  // body: JSON.stringify({
  //   caseID: template.caseID,
  //   panNo: template.panNo,
  //   template: template.templateName,
  // }),
  const handleDraft = (template) => {
    postTemplateData(template);
  };


  const postTemplateData = async (template) => {
    try {
      const response = await fetch('http://172.16.0.231:5050/inbox/doc', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cid: template.cid,
          pan: template.pan,
        }),
      });
      // .then(response => response.json())
      //   .then(responseData => {
      //       sessionStorage.setItem('setHtmlData', (responseData.htmlresponse));
      //   })
      const data = await response.json();
      // const getchannel = data.channelID;
      sessionStorage.setItem('channelId', (data.cid));
      sessionStorage.setItem('setHtmlData', (data.doc));
      
      console.log('Response from server:', data);
      navigate('/template');
      window.location.reload()
    } catch (error) {
      console.error('Error posting data:', error);
    }
  };

  // const templates = [
    // { panNo: '12345', templateName: 'Template 1', createdDate: '01 Jan 2024', createdBy: 'demo1' },
    // { panNo: '12345', templateName: 'Template 2', createdDate: '06 Nov 2023', createdBy: 'demo2' },
    // { panNo: '12345', templateName: 'Template 3', createdDate: '15 May 2024', createdBy: 'demo3' }
  // ];

  // const handleDelete = async (template) => {
  //   try {
  //     const response = await fetch('http://localhost:4000/deleteTemplate', {
  //       method: 'DELETE',
  
  //     });

  //     console.log('delete is trigger');

  //   } catch (error) {
  //     console.error('Error deleting data:', error);
  //   }
  // };
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        // const response = await fetch('http://localhost:4000/templates');
        const response = await fetch('http://172.16.0.231:5050/inbox');
        const data = await response.json();
        console.log(data);
        setTemplates(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <Container fluid className="custom-container">

      <div className="d-flex justify-content-between align-items-center mb-3">
      <h4>All Templates</h4>

      <InputGroup className="search-box">
          <FormControl
            placeholder="Search"
            className='input-serachbox'
          />
          <i className='fas fa-search'></i>
          <InputGroup.Text>
          
          </InputGroup.Text>
        </InputGroup>
        </div>
      <Table className="full-width-table">
        {/* <thead >
          <tr>
            <th>PAN no</th>
            <th>Template name</th>
            <th>Type</th>
            <th>Created date <i className='fas fa-arrow-up'></i></th>
            <th>Created by</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>12345</td>
            <td>Template 1</td>
            <td>draft</td>
            <td>01 Jan 2024</td>
            <td>demo1</td>
            <td onClick={handledraft}><i className='fas fa-eye'></i></td>
          </tr>
          <tr>
            <td>12345</td>
            <td>Template 2</td>
            <td>sent</td>
            <td>06 Nov 2023</td>
            <td>demo2</td>
            <td><i className='fas fa-eye'></i></td>
          </tr>
          <tr>
            <td>12345</td>
            <td>Template 3</td>
            <td>draft</td>
            <td>15 May 2024</td>
            <td>demo3</td>
            <td><i className='fas fa-eye'></i></td>
          </tr>
        </tbody> */}
      <thead >
          <tr>
            <th>Case ID</th>
            <th>PAN no</th>
            <th>Template name</th>
            <th>Status Type</th>
            <th >Created date   <i className='fas fa-arrow-up'></i></th>
            <th>Created by</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {templates.map((template, index) => (
            <tr key={index}>
              <td>{template.cid}</td>
             <td>{template.pan}</td>
              <td>{template.tn}</td>
              <td>{template.statustype}</td>
              <td>{new Date(template.cdate).toLocaleDateString()}</td>
              <td>{template.cby}</td>
              {/* <td onClick={handledraft}><i className='fas fa-eye'></i></td> */}
              {/* <td onClick={() => handleDraft(template)}><i className='fas fa-eye'></i></td> */}
              <td>
                <i className='fas fa-eye' onClick={() => handleDraft(template)}></i>
                {/* <i className='fas fa-trash' onClick={() => handleDelete(template)} style={{ marginLeft: '20px', cursor: 'pointer' }}></i> */}
              </td>
            </tr>
          ))}
        </tbody>
        {/* <tbody>
          {templates.map((template, index) => (
            <tr key={index}>
              <td>{template.cid}</td>
              <td>{template.pan}</td>
              <td>{template.tn}</td>
              <td>{new Date(template.cdate).toLocaleDateString()}</td>
              <td>{template.cby}</td>
              <td onClick={() => handleDraft(template)}><i className="fas fa-eye"></i></td>
            </tr>
          ))}
        </tbody> */}
        {/* <tbody>
          {templates.map((template, index) => (
            <tr key={index}>
              <td>{template.panNo}</td>
              <td>{template.templateName}</td>
              <td>{template.createdDate}</td>
              <td>{template.createdBy}</td>
              <td onClick={handledraft}><i className='fas fa-eye'></i></td>
            </tr>
          ))}
        </tbody> */}
      </Table>
    </Container>
  );
};

export default Inbox;
