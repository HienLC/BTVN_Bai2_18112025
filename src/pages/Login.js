import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [usernameValid, setUsernameValid] = useState(null);
  const [passwordValid, setPasswordValid] = useState(null);
  const navigate = useNavigate();

  const isUsernameValid = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return value.length >= 5 && emailRegex.test(value);
  };

  const isPasswordValid = (value) => {
    return value.length >= 5;
  };

  useEffect(() => {
    if (username.length > 0) {
      setUsernameValid(isUsernameValid(username));
    } else if (username.length === 0) {
      setUsernameValid(null); 
    }
  }, [username]);

  useEffect(() => {
    if (password.length > 0) {
      setPasswordValid(isPasswordValid(password));
    } else if (password.length === 0) {
      setPasswordValid(null);
    }
  }, [password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const finalUsernameValid = isUsernameValid(username);
    const finalPasswordValid = isPasswordValid(password);

    setUsernameValid(finalUsernameValid);
    setPasswordValid(finalPasswordValid);

    if (!username || !password) {
      setError('Vui lòng nhập đầy đủ Username và Password.');
      return;
    }
    
    if (!finalUsernameValid || !finalPasswordValid) {
      setError('Username phải là Email và có độ dài tối thiểu 5 ký tự. Password có độ dài tối thiểu 5 ký tự.');
      return;
    }

    if (username === 'admin@web888.vn' && password === '123456') {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/');
    } else {
      setError('Đăng nhập thất bại. Vui lòng kiểm tra lại Username/Password.');
      localStorage.setItem('isLoggedIn', 'false');
    }
  };

  const getValidationClass = (isValid) => {
    if (isValid === null) return '';
    return isValid ? 'valid' : 'invalid';
  };
  
  return (
    <>
      <Header />
      <div className="login-page-container">
        <div className="login-form-container">
          <h2>Login Form</h2>
          <p className="subtitle">Sign in to start your session</p>
          
          <form onSubmit={handleSubmit}>
            <div className={`input-group ${getValidationClass(usernameValid)}`}>
              <label>Username</label>
              <input 
                type="email"
                placeholder="email" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
              />
            </div>

            <div className={`input-group ${getValidationClass(passwordValid)}`}>
              <label>Password</label>
              <input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
              />
            </div>
            
            {error && <div className="error-message">{error}</div>}

            <div className="form-actions">
              <button type="button" className="register-btn">REGISTER</button>
              <button type="submit" className="signin-btn">Sign In</button>
            </div>
          </form>
          
          <Link to="/register" className="register-link">Đăng ký giao diện như hình</Link>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;