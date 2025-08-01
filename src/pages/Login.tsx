import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

// Functional component
const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const navigate = useNavigate(); 

  function getCookie(name: string): string | null {
  const matches = document.cookie.match(new RegExp(
    `(?:^|; )${name.replace(/([$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1')}=([^;]*)`
  ));
  return matches ? decodeURIComponent(matches[1]) : null;
}


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      // Get CSRF token cookie from Laravel
      await fetch('http://localhost:8000/sanctum/csrf-cookie', {
        credentials: 'include',
      });

      const token = getCookie('XSRF-TOKEN');

      // Post login credentials
      const res = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-XSRF-TOKEN': token || '',
        },
        credentials: 'include', // Important: allows cookies
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        setErrorMsg(errorData.message || 'Connection failed.');
        return;
      }

      const data = await res.json();
      console.log('User logged in:', data.user);

      navigate('/dashboard');

    } catch (error) {
      setErrorMsg('Server error. Please try again.');
    }
  };

  return (
<>
<div className="section header-section">
<div className="section-inner">
<div className="col-parent">
<div className="column LogoCol">
<Link to="/"><img src="images/logo.svg"/></Link>
</div>

<div className="column cstmCol">
<p>Vous avez déjà un compte ?</p>
<Link to="/"> <button className="cstmBtn head-btn" type="button"> Se connecter</button></Link>
</div>


</div>
</div>
</div>


<div className="section ">
<div className="section-inner">
<div className="column">
<div className="form-box login-form">
<h2>Bienvenue à nouveau !</h2>
<p>Veuillez vous connecter pour accéder à vos guides comptables et continuer à apprendre avec le Groupe GD.</p>
    <form onSubmit={handleSubmit}>
     <div className="field-wrapper ">
     
        <div className="field">
      <label className="small-body" htmlFor="">Courriel</label>
      <input type="email" name="email" required value={email} onChange={e => setEmail(e.target.value)}/>
        </div> 
     
     <div className="field">
      <label className="small-body" htmlFor="">Mot de passe</label>
      <input type="password" name="password" required value={password} onChange={e => setPassword(e.target.value)}/>
    
      </div> 
      <div className="field login-links">
      <p className="small-body">Vous avez oublié votre mot de passe ?</p>
      <p><a className="small-link" href="#">Réinitialiser le mot de passe</a></p>
       </div>
      {errorMsg && <p className="error-message" style={{ color: 'red' }}>{errorMsg}</p>}

    <div className="field submit-btnfield">     
      <button className="submitBtn" type="submit"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
  <path d="M10.4992 13.2588L9.90324 13.8564L11.0968 15.0499L11.6944 14.454L10.4992 13.2588ZM14.4731 10.48L15.0707 11.0777L15.6667 10.48L15.0707 9.88243L14.4731 10.48ZM11.6944 6.50608L11.0968 5.91016L9.90324 7.10369L10.4992 7.70131L11.6944 6.50608ZM11.6944 14.454L15.0707 11.0777L13.8755 9.88243L10.4992 13.2588L11.6944 14.454ZM15.0707 9.88243L11.6944 6.50608L10.4992 7.70131L13.8755 11.0777L15.0707 9.88243ZM14.4731 9.63595H3.5V11.3241H14.4731V9.63595Z" fill="#2A2A2A"/>
</svg> S’inscrire</button>
        </div> 
    
    
    </div>
    
    </form>
</div>
</div>
</div>
</div>



<div className="section fooSection">
<div className="section-inner">
<p className="footerText">© Groupe GD Inc. Tous droits réservés. Pour en savoir plus, visitez notre <a href="#">site web principal.</a></p>
</div>
</div>
</>
);
};
export default Login;
