import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Booklist = () => {
  const navigate = useNavigate();

  const handleAddBookClick = () => {
    navigate('/addbook'); 
  };
  
  const [books, setBooks] = useState([]);

  // Fetch book data on component mount
  useEffect(() => {
    fetch('http://localhost:8000/api/books', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => setBooks(data))
      .catch(err => console.error('Error fetching books:', err));
  }, []);

  function getCookie(name) {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    if (match) return decodeURIComponent(match[2]);
  }

  const handleDelete = async (bookId) => {
  const confirmDelete = window.confirm('Are you sure you want to delete this book?');

  if (!confirmDelete) return;

  try {
    // Get CSRF token before DELETE request
    await fetch('http://localhost:8000/sanctum/csrf-cookie', {
      credentials: 'include',
    });

    const token = getCookie('XSRF-TOKEN');

    const res = await fetch(`http://localhost:8000/api/books/${bookId}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'X-XSRF-TOKEN': token,
      },
      credentials: 'include',
    });

    if (res.ok) {
      // Option 1: Reload books
      setBooks(books.filter(book => book.id !== bookId));

      // // Option 2: Optional success message
      // setSuccessMsg('User deleted successfully');
    } else {
      const error = await res.json();
      console.error('Delete failed:', error);
      
    }
  } catch (err) {
    console.error('Delete error:', err);
    
  }
};
  return(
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
<div className="column">
<h2>Liste de livres</h2>
</div>

<div className="column ">

<button className="cstmBtn widthAuto" type="button" onClick={handleAddBookClick}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path d="M16 10.8571H10.8571V16H9.14286V10.8571H4V9.14286H9.14286V4H10.8571V9.14286H16V10.8571Z" fill="#2A2A2A"/>
</svg> Ajouter un nouveau livre</button>
</div>
</div>
<div className="column">
<div className="table-view booklist">
<table border="1" cellSpacing="0" cellPadding="10">
  <thead>
    <tr>
      <th>Couverture du livre</th>
      <th>Titre de l'ouvrage</th>
      <th>Version</th>
      <th>Type de livre</th>
      <th>Date de publication</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
  {books.length === 0 ? (
          <tr>
            <td colSpan="4">Aucun utilisateur trouvé.</td>
          </tr>
        ) : (
          books.map((book) => (
    <tr key={book.id}>
      <td><img src={`http://localhost:8000/storage/${book.book_cover}`} alt="Calcul de pièces"/></td>
      <td>{book.title}</td>
      <td>{book.version}</td>
      <td><span className="Tealbg">{book.category}</span></td>
      <td>{book.publication_date}</td>
      <td>
        <button className="edit" onClick={() => navigate(`/edit-book/${book.id}`)}></button>
        <button className="download"></button>
        <button className="delete" onClick={() => handleDelete(book.id)}></button>
      </td>
    </tr>  
    ))
    )}  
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

export default Booklist;