import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Adduser = () => {
	const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: '',
    full_name: '',
    email: '',
    role: 'Client',
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  if (match) return decodeURIComponent(match[2]);
}

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
    	// First: Get CSRF cookie from Laravel
    await fetch('http://localhost:8000/sanctum/csrf-cookie', {
      credentials: 'include',
    });

    // Read token from cookie
        const token = getCookie('XSRF-TOKEN');

      const response = await fetch('http://localhost:8000/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-XSRF-TOKEN': token,
        },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMsg('Utilisateur ajouté avec succès!');
        setFormData({ first_name: '', full_name: '', email: '', role: '' });
        
      } else {
        
        setErrorMsg('Erreur lors de l’ajout de l’utilisateur.');
      }
    } catch (err) {
      setErrorMsg('Erreur réseau ou serveur.');
    } finally {
      setLoading(false);
    }
  };
	return (
		<>
<div className="section header-section">
<div className="section-inner">
<div className="col-parent">
<div className="column LogoCol">
<Link to="#"><img src="images/logo.svg"/></Link>
</div>
<div className="column middleCol">
<nav className="navbar">
          
            <ul className="nav-links">
                <li><Link to="#">Liste de livres</Link></li>
                <li><Link to="#">Liste des utilisateurs</Link></li>
                <li><Link to="#">Lien</Link></li>
                <li><Link to="#">Lien</Link></li>
            </ul>
            <div className="hamburger" id="hamburger">
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </div>
        </nav>
</div>

<div className="column cstmCol">
<span className="search"><img src="images/search.png"/></span>
<span className="search"><img src="images/bell.png"/></span>
<span className="userProfile"><span>MR</span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
  <path d="M8.5 12.5L3 6.5L14 6.5L8.5 12.5Z" fill="#2A2A2A"/>
</svg></span>
</div>
</div>
</div>
</div>


<div className="section mt20">
<div className="section-inner">
<div className="col-parent">
<div className="column retour">
<p style= {{marginBottom:"24px" }}><Link to="#">
<svg xmlns="http://www.w3.org/2000/svg" width="15" height="16" viewBox="0 0 15 16" fill="none">
  <path d="M7.14844 12.2188L2.92969 8L7.14844 3.78125M3.51562 8H12.0703" stroke="#4E8D98" strokeWidth="1.40625" strokeLinecap="round" strokeLinejoin="round"/>
</svg> Retour</Link></p>
<h2>Ajouter un utilisateur</h2>
</div>

</div>
</div>

</div>



<div className="section ">
<div className="section-inner">
<div className="column">
<div className="form-box modifyUser">
 
    <form onSubmit={handleSubmit}>
	
	  	<div className="field save-btnfield">	
		<h3>Informations générales</h3>
           		
			<button className="submitBtn" type="submit" disabled={loading}>
			{loading ? 'Ajout...' : (
      <>
			<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
			<path d="M7.89571 15L3 9.78586L4.22393 8.48233L7.89571 12.3929L15.7761 4L17 5.30353L7.89571 15Z" fill="#2A2A2A"/>
		</svg> Ajouter
		</>
		)}
		</button>
        </div>

        {errorMsg && <p style={{ color: 'red' }}>{errorMsg}</p>}
         {successMsg && <p style={{ color: 'green' }}>{successMsg}</p>}
	 
	   <div className="field-wrapper">	   
	   
        <div className="field">
			<label className="small-body" htmlFor="first_name">Prénom</label>
			<input type="text" id="first_name" name="first_name" value={formData.first_name} onChange={(handleChange)} required/>
        </div> 
		 
		 <div className="field">
			<label className="small-body" htmlFor="full_name">Nom</label>
			<input type="text" id="full_name" name="full_name" value={formData.full_name} onChange={handleChange} required/>
		
        </div> 
		 <div className="field">
			<label className="small-body" htmlFor="email">Courriel</label>
			<input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required/>
		
        </div> 
		
		 <div className="field">
			<label className="small-body" htmlFor="role">Rôle</label>
			<select name="role" id="role" value={formData.role} onChange={handleChange}>
				  <option value="Client">Client</option>
          <option value="Admin">Admin</option>
			</select>
		  </div> 
		  </div>
	 </form>
</div>
</div>
</div>
</div>
<div className="section">
<div className="section-inner">
<div className="column">
<div className="table-view addUser">
<div className="tableHeader">
<h3>Codes utilisés</h3> <span className="filterIcon"><img src="images/filtericon.png"/></span>	<button className="cstmBtn" type="submit"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path d="M16 10.8571H10.8571V16H9.14286V10.8571H4V9.14286H9.14286V4H10.8571V9.14286H16V10.8571Z" fill="#2A2A2A"/>
</svg> Ajouter l'accès au livre</button></div>
 <h2>Aucun livre n'a encore été ajouté</h2>
</div>
</div>

</div>
</div>



<div className="section fooSection" style={{ borderTop: "1px solid #E3E3E3" }}>
<div className="section-inner">
<div className="col-parent">
<div className="column">
<p className="small-body">© Groupe GD Inc. Tous droits réservés. Pour en savoir plus, visitez notre <a className="small-link" href="https://www.groupegd.com/">site web principal.</a></p></div>
<div className="column">
<ul className="fooNavigation">
<li><Link className="small-title" to="#">Conditions d'utilisation</Link></li>
<li><Link className="small-title" to="#">Politique de confidentialité</Link></li>
</ul>
</div>
</div>
</div>
</div>
</>
);
};

export default Adduser;