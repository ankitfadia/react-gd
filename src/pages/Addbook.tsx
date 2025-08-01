import { useState } from 'react';
const Addbook = () => {

  const [formData, setFormData] = useState({
  title: '',
  category: 'Theory',
  version: '',
  publication_date: '',
  book_path: null,
  book_cover: null,
  });

// Handle form fields for text and date inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

// Handle form fields for file inputs
  const handleFileChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.files[0] });
  };

  function getCookie(name) {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    if (match) return decodeURIComponent(match[2]);
  }
  const handleSubmit = async (e) => {
  e.preventDefault();

  const data = new FormData();
  data.append('title', formData.title);
  data.append('category', formData.category);
  data.append('version', formData.version);
  data.append('publication_date', formData.publication_date);
  if (formData.book_path) data.append('book_path', formData.book_path);
  if (formData.book_cover) data.append('book_cover', formData.book_cover);

  try {
      // First: Get CSRF cookie from Laravel
    await fetch('http://localhost:8000/sanctum/csrf-cookie', {
      credentials: 'include',
    });

    // Read token from cookie
    const token = getCookie('XSRF-TOKEN');

    await fetch('http://localhost:8000/api/books', {
        method: 'POST',
        headers: {
          'X-XSRF-TOKEN': token,
        },
        body: data,
        credentials: 'include',
    });

    alert('Livre ajouté avec succès !');
  } catch (error) {
    console.error('Erreur lors de l’ajout :', error);
  }
};


  return (
  <>
<div className="section header-section">
<div className="section-inner">
<div className="col-parent">
<div className="column LogoCol">
<a href="#"><img src="images/logo.svg"/></a>
</div>
<div className="column middleCol">
<nav className="navbar">
          
            <ul className="nav-links">
                <li><a href="#">Liste de livres</a></li>
                <li><a href="#">Liste des utilisateurs</a></li>
                <li><a href="#">Lien</a></li>
                <li><a href="#">Lien</a></li>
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
<p style={{ marginBottom:"24px" }}><a href="#">
<svg xmlns="http://www.w3.org/2000/svg" width="15" height="16" viewBox="0 0 15 16" fill="none">
  <path d="M7.14844 12.2188L2.92969 8L7.14844 3.78125M3.51562 8H12.0703" stroke="#4E8D98" strokeWidth="1.40625" strokeLinecap="round" strokeLinejoin="round"/>
</svg> Retour</a></p>
<h2>Modifier un utilisateur</h2>
</div>
<div className="column ">
<button className="cstmBtn disableC" type="submit" form="addBookForm">
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <g opacity="0.4">
    <path d="M7.89571 15L3 9.78586L4.22393 8.48233L7.89571 12.3929L15.7761 4L17 5.30353L7.89571 15Z" fill="#2A2A2A"/>
  </g>
</svg> Publier</button>

</div>



</div>
</div>

</div>



<div className="section ">
<div className="section-inner">
<div className="column">
<div className="form-box addbook">
 
    <form id="addBookForm" onSubmit={handleSubmit}>	
	   <div className="field-wrapper">	   
        <div className="field fullWidth">
			<label className="small-body" htmlFor="title">Titre</label>
			<input type="text" id="title" name="title" onChange={handleChange} required placeholder="Entrez le titre du livre"/>
        </div> 
		 
		 <div className="field fullWidth">
			<label className="small-body" htmlFor="category">Type de livre</label>
			<select name="category" id="category" onChange={handleChange}>
				  <option value="Theory">Theory</option>
				  <option value="Demo 1">Demo 1</option>
				  <option value="Demo 2">Demo 2</option>
				  <option value="Demo 3">Demo 3</option>
			</select>
		
        </div> 
		<div className="field">
			<label className="small-body" htmlFor="version">Version du livre</label>
			 <input type="text" id="version" name="version" onChange={handleChange} required placeholder="Rédiger une version du livre"/>
		
        </div>
		 <div className="field">
			<label className="small-body" htmlFor="publication_date">Date de publication</label>
			<input type="date" id="publication_date" name="publication_date" onChange={handleChange} required/>
		
        </div> 
		
	
		 <div className="field fullWidth">
			<label className="small-body" htmlFor="book_path">Téléverser le PDF</label>
		    <input type="file" id="book_path" name="book_path" onChange={handleFileChange}/>
		
        </div>
		</div>
		
	 <div className="field-wrapper-right">
	  <div className="field">
			<label className="small-body" htmlFor="book_cover">Image</label>
		    <input type="file" id="book_cover" name="book_cover" onChange={handleFileChange}/>
		
        </div>
	
	 </div>
    </form>
</div>
</div>
</div>
</div>
<div className="section ">
<div className="section-inner">

<div className="column">
<div className="table-view modiuser addbook-table">
<div className="tableHeader">
<h3>Codes table</h3> <button className="cstmBtn" type="submit"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path d="M16 10.8571H10.8571V16H9.14286V10.8571H4V9.14286H9.14286V4H10.8571V9.14286H16V10.8571Z" fill="#2A2A2A"/>
</svg> Générer de nouveaux codes</button></div>
<table border="1" cellSpacing="0" cellPadding="10">
  <thead>
    <tr>
      <th>Code utilisé</th>
      <th>Statut</th>
      <th>Actions</th>
     
       
    </tr>
  </thead>
  <tbody>
    <tr className="genCode">
	<td col-span="2">
  <h2>Aucun code n'a encore été généré</h2>
  <p>Aucun code n'a encore été généré</p> 
  </td>
  </tr>
  </tbody>
  <tbody className="noCode">
    <tr>
      <td>162KSKOLEP</td>
      <td>Disponible</td>       
      <td>
        <button className="addBook-btn markuse"><img src="images/zondicons_minus-outline.png"/> Marquer comme utilisé</button>          
      </td>
    </tr>
    <tr>
      <td>162KSKOLEP</td>
      <td>Disponible</td>     	  
      <td>
        <button className="addBook-btn markuse"><img src="images/zondicons_minus-outline.png"/> Marquer comme utilisé</button>
      </td>
    </tr>
    <tr>
      <td>162KSKOLEP</td>       
      <td><a href="#">Utilisé</a></td>        	  
      <td>
        <button className="addBook-btn markava"><img src="images/material-symbols.png"/> Marquer comme disponible</button>
      </td>
    </tr>
    <tr>
      <td>162KSKOLEP</td>
      <td><a href="#">Utilisé</a></td>            
      <td>
         <button className="addBook-btn markava"><img src="images/material-symbols.png"/> Marquer comme disponible</button>
      </td>
    </tr>
 
  </tbody>
 
</table>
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
<li><a className="small-title" href="#">Conditions d'utilisation</a></li>
<li><a className="small-title" href="#">Politique de confidentialité</a></li>
</ul>
</div>
</div>
</div>
</div>
</>
);
};
export default Addbook;