import { useState } from 'react'; // useState is React Hook
import { Link } from 'react-router-dom';

// Functional component
const Signup = () => {

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    password_confirmation: '',
    accept: false
  });

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  if (match) return decodeURIComponent(match[2]);
}


  
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        // Get CSRF cookie
        await fetch('http://localhost:8000/sanctum/csrf-cookie', {
          credentials: 'include',
        });

        // Read token from cookie
        const token = getCookie('XSRF-TOKEN');
console.log('XSRF-TOKEN cookie:', token);
        // Send registration data
        const response = await fetch('http://localhost:8000/register', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-XSRF-TOKEN': token,
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration successful!");
        // redirect or clear form
      } else {
        console.error('Validation errors:', data.errors);
        alert("Error: " + JSON.stringify(data.errors));
      }
    } catch (err) {
      console.error("Registration failed", err);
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
<Link to="/"><button className="cstmBtn head-btn" type="button"> Se connecter</button></Link>
</div>


</div>
</div>
</div>


<div className="section ">
<div className="section-inner">
<div className="column">
<div className="form-box">
<h2>Créez votre compte</h2>
<p>Pour accéder à nos guides comptables et commencer votre parcours d'apprentissage avec le Groupe GD, veuillez remplir le formulaire ci-dessous.</p>

    <form onSubmit={handleSubmit}>
     <div className="field-wrapper">
      <div className="field">
      <label className="small-body" htmlFor="">Prénom</label>
      <input type="text" id="" name="first_name" required value={formData.first_name} onChange={handleChange} />
        </div>
    <div className="field">
      <label className="small-body" htmlFor="">Nom</label>
      <input type="text" id="" name="last_name" required value={formData.last_name} onChange={handleChange} />
        </div>
        <div className="field">
      <label className="small-body" htmlFor="">Courriel</label>
      <input type="email" id="" name="email" required value={formData.email} onChange={handleChange}/>
        </div> 
     <div className="field">
      <label className="small-body" htmlFor="">Mot de passe</label>
      <input type="password" id="" name="password" required value={formData.password} onChange={handleChange} />
      <div className="caption">*8 caractères au minimum, dont 1 chiffre et 1 symbole</div>
        </div> 
     <div className="field">
      <label className="small-body" htmlFor="">Confirmer le mot de passe</label>
      <input type="password" id="" name="password_confirmation" required value={formData.password_confirmation} onChange={handleChange}/>
        </div> 
     <div className="field checkbox-field">     
      <input type="checkbox" id="accept " name="accept" required checked={formData.accept} onChange={handleChange} />
      <label className="checkbox-label " htmlFor="accept ">J'accepte les conditions d'utilisation et la politique de confidentialité.</label>
        </div> 
    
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

export default Signup;
