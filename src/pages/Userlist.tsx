import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Userlist = () => {
  const navigate = useNavigate();

  const handleAddUserClick = () => {
    navigate('/adduser'); 
  };
  
  const [users, setUsers] = useState([]);

  // Fetch user data on component mount
  useEffect(() => {
    fetch('http://localhost:8000/api/users', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error('Error fetching users:', err));
  }, []);

  function getCookie(name) {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    if (match) return decodeURIComponent(match[2]);
  }

  const handleDelete = async (userId) => {
  const confirmDelete = window.confirm('Are you sure you want to delete this user?');

  if (!confirmDelete) return;

  try {
    // Get CSRF token before DELETE request
    await fetch('http://localhost:8000/sanctum/csrf-cookie', {
      credentials: 'include',
    });

    const token = getCookie('XSRF-TOKEN');

    const res = await fetch(`http://localhost:8000/api/users/${userId}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'X-XSRF-TOKEN': token,
      },
      credentials: 'include',
    });

    if (res.ok) {
      // Option 1: Reload users
      setUsers(users.filter(user => user.id !== userId));

      // // Option 2: Optional success message
      // setSuccessMsg('User deleted successfully');
    } else {
      const error = await res.json();
      console.error('Delete failed:', error);
      setErrorMsg('Failed to delete user');
    }
  } catch (err) {
    console.error('Delete error:', err);
    setErrorMsg('Something went wrong');
  }
};

  return(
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
<h2>Liste des utilisateurs</h2>
</div>

<div className="column userSearch">
<div>
<input type="text" placeholder="Recherche par email ou par nom"/>
<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
  <path d="M22.4508 21.9508C22.7541 21.6475 22.7541 21.1558 22.4508 20.8525L17.134 15.5357C18.5436 13.8434 19.2466 11.6728 19.0966 9.4754C18.9466 7.27803 17.9552 5.22307 16.3287 3.73803C14.7022 2.25298 12.5657 1.45218 10.3638 1.50221C8.1619 1.55224 6.06404 2.44926 4.50665 4.00665C2.94926 5.56404 2.05224 7.6619 2.00221 9.86381C1.95218 12.0657 2.75298 14.2022 4.23803 15.8287C5.72307 17.4552 7.77803 18.4466 9.9754 18.5966C12.1728 18.7466 14.3434 18.0436 16.0357 16.634L21.3525 21.9508C21.6558 22.2541 22.1475 22.2541 22.4508 21.9508ZM3.58127 10.072C3.58127 8.68938 3.99127 7.33779 4.75943 6.18817C5.52758 5.03855 6.61938 4.14253 7.89677 3.61341C9.17417 3.0843 10.5798 2.94586 11.9358 3.2156C13.2919 3.48534 14.5375 4.15114 15.5152 5.12882C16.4929 6.10649 17.1587 7.35212 17.4284 8.70819C17.6982 10.0643 17.5597 11.4699 17.0306 12.7473C16.5015 14.0246 15.6055 15.1165 14.4559 15.8846C13.3062 16.6528 11.9547 17.0628 10.572 17.0628C8.71859 17.0607 6.94166 16.3235 5.63109 15.0129C4.32051 13.7024 3.58333 11.9254 3.58127 10.072Z" fill="#2A2A2A"/>
</svg>

</div>
<button className="cstmBtn widthAuto" type="button" onClick={handleAddUserClick}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path d="M16 10.8571H10.8571V16H9.14286V10.8571H4V9.14286H9.14286V4H10.8571V9.14286H16V10.8571Z" fill="#2A2A2A"/>
</svg> Ajouter un nouveau livre</button>
</div>


</div>
<div className="column">
<div className="table-view userlist">
<table border="1" cellSpacing="0" cellPadding="10">
  <thead>
    <tr>
      <th>Nom d'utilisateur</th>
      <th>Courriel</th>
      <th>Rôle</th>
      <th>Actions</th>
       
    </tr>
  </thead>
  <tbody>
   {users.length === 0 ? (
          <tr>
            <td colSpan="4">Aucun utilisateur trouvé.</td>
          </tr>
        ) : (
          users.map((user) => (
    <tr key={user.id}>
      <td><span className="userImg">
        {user.image ? (
          <img src={`http://localhost:8000/storage/${user.image}`} alt={user.name} />
        ) : (
          `${user.name?.charAt(0) || ''}`
        )}
      </span>
      {user.name} </td>
      <td>{user.email}</td>
      <td>{user.role}</td>     
      <td>
        <button className="edit" onClick={() => navigate(`/edit-user/${user.id}`)}></button>       
        <button className="delete" onClick={() => handleDelete(user.id)}></button>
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

<div className="section fooSection" style= {{ borderTop: "1px solid #E3E3E3" }}>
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

export default Userlist;