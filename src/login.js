import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './itl_logo_1.png';
import sideimg from './undraw_login_re_4vu2 1.png';
import './App.css';

const userdummy = {
    id: 'e1',
    name: 'AO',
    username: 'AO',
    password: 'AO',
    avatar: 'https://randomuser.me/api/portraits/men/20.jpg',
    role: 'writer'
};

const userdummy1 = {
  id: 'e2',
  name: 'SO',
  username: 'SO',
  password: 'SO',
  avatar: 'https://randomuser.me/api/portraits/men/28.jpg',
  role: 'writer'
};

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    let user = null;
    if (username === 'AO' && password === 'AO') {
      user = userdummy;
    } else if (username === 'SO' && password === 'SO') {
      user = userdummy1;
    }

    if (user) {
      sessionStorage.setItem('user', JSON.stringify(user));
      onLogin();
      navigate('/');
    } else {
      alert('Invalid credentials');
    }
  };

  const isLoginButtonDisabled = !username || !password;
  const buttonClass = isLoginButtonDisabled ? 'form_button form_button_disabled' : 'form_button form_button_enabled';

  return (
    <div className="full_login_page">
      <div className="login_container">
        <div className="side_left">
          <div className="side_left_sub">
            <div className="login_logo">
              <img src={logo} alt="Logo" className='login_logo_img' />
            </div>
            <div className="login_middle">
              <h1>Log in</h1>
              <div className="form_items">
                <div className="form_item_1">
                  <label className="form_label_1">Username</label> <br />
                  <input 
                    type="text" 
                    className="form_input_1"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="form_item_2">
                  <label className="form_label_1">Password</label> <br />
                  <input 
                    type="password" 
                    className="form_input_2"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="form_item_3">
                  <button type='button' className={buttonClass} disabled={isLoginButtonDisabled} onClick={handleLogin}>
                    Log in
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="side_right">
          <img src={sideimg} alt="Side" className='side_right_img' />
        </div>
      </div>
    </div>
  );
};

export default Login;
