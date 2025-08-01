import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

  const Editbook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [codeCount, setCodeCount] = useState(1);
  const [codes, setCodes] = useState<string[]>([]);
  const [existingCodes, setExistingCodes] = useState([]);
  const [bookData, setBookData] = useState({ title: '', category: '', version: '', publication_date: '', book_path: null, book_cover: null });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  function getCookie(name) {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    if (match) return decodeURIComponent(match[2]);
  }

  const handleGenerateCodes = async () => {
  const newCodes = Array.from({ length: codeCount }, () =>
    Math.random().toString(36).substring(2, 10).toUpperCase()
  );


  await fetch('http://localhost:8000/sanctum/csrf-cookie', {
      credentials: 'include',
    });

    // Read token from cookie
    const token = getCookie('XSRF-TOKEN');


  await fetch('http://localhost:8000/api/save-codes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-XSRF-TOKEN': token,
    },
    credentials: 'include',
    body: JSON.stringify({
      codes: newCodes,
      book_id: id 
    })
  });

  setCodes([...codes, ...newCodes]);
  setShowModal(false);

  fetchExistingCodes();
};

      
  useEffect(() => {
  fetch(`http://localhost:8000/api/books/${id}`, {
    method: 'GET',
    credentials: 'include', // Important to send session cookie
    headers: {
      'Accept': 'application/json',
    },
  })
    .then((res) => {
      if (!res.ok) throw new Error('Unauthorized or session expired');
      return res.json();
    })
    .then((data) => setBookData(data))
    .catch((err) => {
      console.error('Failed to fetch book', err);
      setErrorMsg('You are not authorized or session expired.');
    });
}, [id]);

  const fetchExistingCodes = () => {
    fetch(`http://localhost:8000/api/books/${id}/codes`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Accept': 'application/json',
      },
    })
      .then(res => res.json())
      .then(data => setExistingCodes(data))
      .catch(err => console.error("Failed to fetch codes:", err));
  };

  useEffect(() => {
    fetchExistingCodes();
  }, [id]);

  const handleChange = (e) => {
    setBookData({ ...bookData, [e.target.name]: e.target.value });
  };

  // Handle form fields for file inputs
  const handleFileChange = (e) => {
  setBookData({ ...bookData, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // First: Get CSRF cookie from Laravel
      await fetch('http://localhost:8000/sanctum/csrf-cookie', {
        credentials: 'include',
      });

    // Read token from cookie
     const token = getCookie('XSRF-TOKEN');

      const res = await fetch(`http://localhost:8000/api/books/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-XSRF-TOKEN': token,
        },
        body: JSON.stringify(bookData),
        credentials: 'include',
      });

      if (res.ok) {
        navigate('/booklist'); // redirect after successful update
      } else {
        const err = await res.json();
        console.error('Validation failed:', err);
      }
    } catch (error) {
      console.error('Update error:', error);
    }
  };
 return (
  <>
<div className="section header-section">
<div className="section-inner">
<div className="col-parent">
<div className="column LogoCol">
<a href="#"><img src="/images/logo.svg"/></a>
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
<span className="search"><img src="/images/search.png"/></span>
<span className="search"><img src="/images/bell.png"/></span>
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
			<input type="text" id="title" name="title" value={bookData.title} onChange={handleChange} required placeholder="Entrez le titre du livre"/>
        </div> 
		 
		 <div className="field fullWidth">
			<label className="small-body" htmlFor="category">Type de livre</label>
			<select name="category" id="category" value={bookData.category} onChange={handleChange}>
				  <option value="Theory">Theory</option>
				  <option value="Demo 1">Demo 1</option>
				  <option value="Demo 2">Demo 2</option>
				  <option value="Demo 3">Demo 3</option>
			</select>
		
        </div> 
		<div className="field">
			<label className="small-body" htmlFor="version">Version du livre</label>
			 <input type="text" id="version" name="version" value={bookData.version} onChange={handleChange} required placeholder="Rédiger une version du livre"/>
		
        </div>
		 <div className="field">
			<label className="small-body" htmlFor="publication_date">Date de publication</label>
			<input type="date" id="publication_date" name="publication_date" value={bookData.publication_date} onChange={handleChange} required/>
		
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
<h3>Codes table</h3> <button className="cstmBtn" type="submit" onClick={() => setShowModal(true)}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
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
  
  <tbody className="noCode">
    {existingCodes.map(code => (
          <tr key={code.id}>
            <td>{code.book_code}</td>
            <td>{code.code_status}</td>      
      <td>
        <button className="addBook-btn markuse"><img src="/images/zondicons_minus-outline.png" style = {{ width: "15px" }}/> Marquer comme utilisé</button>          
      </td>
    </tr>
     ))}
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

{/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Nombre de codes à générer</h2>
            <input
              type="number"
              min="1"
              value={codeCount}
              onChange={(e) => setCodeCount(parseInt(e.target.value))}
            />
            <div className="modal-actions">
              <button onClick={handleGenerateCodes}>Générer</button>
              <button onClick={() => setShowModal(false)}>Annuler</button>
            </div>
          </div>
        </div>
      )}
</>
);
};
export default Editbook;

