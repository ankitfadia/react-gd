import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {

  const navigate = useNavigate();

  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [submitMsg, setSubmitMsg] = useState('');
  const [userId, setUserId] = useState<number | null>(null);
  const [books, setBooks] = useState([]);

  const toggleDropdown = () => {
    setShowDropdown(prev => !prev);
  };

  function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  if (match) return decodeURIComponent(match[2]);
}

  useEffect(() => {
  fetch('http://localhost:8000/api/user', {
    method: 'GET',
    credentials: 'include', // required for Sanctum
    headers: {
      'Accept': 'application/json',
    },
  })
    .then(res => {
      if (!res.ok) throw new Error("Not authenticated");
      return res.json();
    })
    .then(data => {
      setUserId(data.id); // <- set the user ID here
    })
    .catch(err => {
      console.error("User fetch failed:", err);
      navigate('/login'); // or redirect to login if not authenticated
    });
}, []);

  useEffect(() => {
  if (!userId) return; // Don't fetch books until userId is set

  fetch('http://localhost:8000/api/books', {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
    credentials: 'include',
  })
    .then(res => {
      if (!res.ok) throw new Error('Failed to fetch books');
      return res.json();
    })
    .then(data => {
      setBooks(data);
    })
    .catch(err => {
      console.error('Error fetching books:', err);
    });
}, [userId]);


  const handleLogout = async () => {
    try {
      await fetch('http://localhost:8000/logout', {
        method: 'POST',
        credentials: 'include', // important for Sanctum
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-XSRF-TOKEN': getCookie('XSRF-TOKEN') || '',
        },
      });

      // Redirect to login or home after logout
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const handleSubmitAccessCode = async () => {
  if (!codeInput.trim()) {
    setSubmitMsg("Veuillez entrer un code.");
    return;
  }

  try {
    await fetch('http://localhost:8000/sanctum/csrf-cookie', {
      credentials: 'include',
    });

    const token = getCookie('XSRF-TOKEN');

    const res = await fetch('http://localhost:8000/api/submit-code', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-XSRF-TOKEN': token,
      },
      credentials: 'include',
      body: JSON.stringify({
        code: codeInput.trim(),
        user_id: userId,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      setSubmitMsg('Accès accordé !');
      setCodeInput('');
      setTimeout(() => {
        setShowModal(false);
        setSubmitMsg('');
      }, 1500);
    } else {
      setSubmitMsg(data.message || "Erreur lors de la vérification du code.");
    }
  } catch (err) {
    setSubmitMsg("Une erreur s'est produite.");
    console.error(err);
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
<div className="column middleCol">
<nav className="navbar">
          
            <ul className="nav-links">
                <li><Link to="/addbook">Liste de livres</Link></li>
                <li><Link to="/userlist">Liste des utilisateurs</Link></li>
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
<span className="userProfile"><span  onClick={toggleDropdown}>MR</span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
  <path d="M8.5 12.5L3 6.5L14 6.5L8.5 12.5Z" fill="#2A2A2A"/>
</svg></span>
{showDropdown && (
<div id="userDropdown" className="dropdown-content">
    <Link to={`/profile/${userId}`}>Profil</Link>
    <button onClick={handleLogout} className="logout-button">Se déconnecter</button>
</div>
)}
</div>


</div>
</div>
</div>
<div className="section mt20">
<div className="section-inner">
<div className="col-parent">
<div className="column">
<h2>Livres disponibles pour vous</h2>
</div>

<div className="column userSearch">
<div className="custoDash">
 <span className="filterIcon"><img src="images/filtericon.png"/> Type de livre
<div className="filterDRP">
<ul>
<li>Sage</li>
<li>Acomba</li>
<li>Théorie</li>
<li>Pratique</li>
<li>Acomba</li>
<li>Sage</li>
</ul>
<div className="applyclose-links">
<Link to="#">Effacer</Link>
<Link className="apply" to="#">Appliquer</Link>
</div>
</div>
</span>
</div>
<button className="cstmBtn widthAuto" type="button" onClick={() => setShowModal(true)}><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path d="M16 10.8571H10.8571V16H9.14286V10.8571H4V9.14286H9.14286V4H10.8571V9.14286H16V10.8571Z" fill="#2A2A2A"/>
</svg> Ajouter un nouveau livre</button>
</div>


</div>

<div className="column">
<div className="grid-view ">
{books.map(book => (
<div className="grid-viewBox">
<img src="images/bookImg1.jpg"/>
<div className="boxContent">
<button className="boxBtn">{book.category}</button>
<h4>{book.title}</h4>
<ul>
<li><span>{book.version} Edition</span><span>301 pp.</span></li>
<li><span>Access Until:</span><span>Mar 12, 2024</span></li>
</ul>
</div>
</div>
))}
</div>
</div>


</div>
</div>



<div className="section">
<div className="section-inner">
<div className="column ctacntnt">

<h2>Développez votre bibliothèque et explorez plus de livres pour améliorer votre apprentissage.</h2>
<button className="cstmBtn addBook" type="button" >
<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
  <path d="M17.8906 3.55252C17.6967 3.36972 17.4673 3.22673 17.2159 3.132C16.9645 3.03727 16.6963 2.99272 16.427 3.00097C14.127 3.07557 12.2553 3.56425 10.8603 4.4543C10.7531 4.52271 10.6277 4.55914 10.4997 4.55914C10.3716 4.55914 10.2463 4.52271 10.139 4.4543C8.74501 3.56458 6.87235 3.0759 4.57236 3.00129C4.30306 2.99257 4.03472 3.03691 3.78332 3.13166C3.53192 3.22642 3.30261 3.36966 3.10903 3.55285C2.91567 3.73443 2.762 3.95246 2.65732 4.19375C2.55265 4.43504 2.49914 4.69458 2.50004 4.95667V13.4444C2.49684 13.951 2.69643 14.4387 3.05617 14.8033C3.41591 15.168 3.90729 15.3808 4.42536 15.3962C6.45869 15.4613 8.15068 15.9011 9.45567 16.7068C9.76885 16.8984 10.1309 17 10.5003 17C10.8698 17 11.2318 16.8984 11.545 16.7068C12.8493 15.9011 14.5416 15.4604 16.5746 15.3962C17.0927 15.3808 17.5841 15.168 17.9438 14.8033C18.3036 14.4387 18.5032 13.951 18.5 13.4444V4.95667C18.5009 4.6945 18.4473 4.43489 18.3426 4.19354C18.2379 3.95219 18.0841 3.73412 17.8906 3.55252ZM4.46836 14.0934C4.29756 14.0854 4.1364 14.0136 4.01822 13.8928C3.90003 13.7721 3.83386 13.6115 3.83336 13.4444V4.95667C3.83317 4.86931 3.85108 4.78281 3.88603 4.70241C3.92098 4.622 3.97223 4.54935 4.0367 4.48884C4.16229 4.36935 4.33076 4.30269 4.50603 4.30314H4.52869C6.58069 4.36829 8.22301 4.78758 9.41 5.54471C9.54246 5.62754 9.68458 5.69458 9.83334 5.74442V15.4167C8.18169 14.5558 6.34017 14.1016 4.46836 14.0934ZM17.1666 13.4444C17.1662 13.6112 17.1002 13.7716 16.9824 13.8923C16.8646 14.0131 16.7038 14.085 16.5333 14.0934C14.6609 14.1012 12.8187 14.5556 11.1667 15.417V5.74474C11.3154 5.69477 11.4575 5.62774 11.59 5.54504C12.777 4.78791 14.4193 4.36992 16.471 4.30346C16.5617 4.29931 16.6523 4.31364 16.7371 4.34556C16.8218 4.37747 16.8989 4.42626 16.9633 4.48884C17.0278 4.54935 17.079 4.622 17.114 4.70241C17.1489 4.78281 17.1668 4.86931 17.1666 4.95667V13.4444Z" fill="#2A2A2A"/>
</svg> Découvrez d'autres livres</button>

<div className="addBook-popup">
<div className="Overlay-popup">
<div className="book-popup">
<span className="closePopup"><img src="images/cross.png"/></span>
<h2>Ajouter un nouveau livre</h2>
<p>Veuillez saisir le code pour recevoir le livre. Vous disposez de <b>5 tentatives par jour</b>.</p>

<input type="text" placeholder="Code de vérification" id="textInput"/>
<div className="error"><p><img src="images/carbon_close-filled.png"/><span>Aucun livre n'a été trouvé avec le code que vous avez saisi, veuillez vérifier l'exactitude de votre saisie. <b>Il vous reste 5 tentatives.</b></span></p></div>
<div className="sucess">Le livre <b>Calcul de pièces</b> a bien été ajouté à votre portail. La date d'expiration est le <b>16 janvier 2025</b></div>
<button className="cstmBtn widthAuto" type="button">
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <g opacity="0.3">
    <path d="M10.4992 12.8486L9.90324 13.4462L11.0968 14.6398L11.6944 14.0438L10.4992 12.8486ZM14.4731 10.0699L15.0707 10.6675L15.6667 10.0699L15.0707 9.47227L14.4731 10.0699ZM11.6944 6.09592L11.0968 5.5L9.90324 6.69354L10.4992 7.29115L11.6944 6.09592ZM11.6944 14.0438L15.0707 10.6675L13.8755 9.47227L10.4992 12.8486L11.6944 14.0438ZM15.0707 9.47227L11.6944 6.09592L10.4992 7.29115L13.8755 10.6675L15.0707 9.47227ZM14.4731 9.2258H3.5V10.914H14.4731V9.2258Z" fill="#2A2A2A"/>
  </g>
</svg> Ajouter</button>
</div>
</div>

</div>

</div>
</div>
</div>




<div className="section">
<div className="section-inner">
<div className="column ctacntnt">

<h2>Il semble que votre bibliothèque soit vide. Commencez à construire votre base de connaissances - trouvez votre premier livre pour commencer à apprendre.</h2>
<button className="cstmBtn addBook" type="button">
<svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
  <path d="M16.5 10.8571H11.3571V16H9.64286V10.8571H4.5V9.14286H9.64286V4H11.3571V9.14286H16.5V10.8571Z" fill="#2A2A2A"/>
</svg> Découvrir des livres </button>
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
{/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Saisir le code d'accès au livre</h2>
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
            />
            {submitMsg && <p>{submitMsg}</p>}
            <div className="modal-actions">
              <button onClick={handleSubmitAccessCode}>Soumettre</button>
              <button onClick={() => setShowModal(false)}>Annuler</button>
            </div>
          </div>
        </div>
      )}
</>
  );
};

export default Dashboard;

