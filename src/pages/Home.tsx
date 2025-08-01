import { Link } from 'react-router-dom';


// Functional component
const Home = () => {
  return (
    <>
    <div className="outerWrapper">
      <div className="innerWrapper">

        <div className="section">
          <div className="section-inner">
            <div className="logo-row">
              <Link to="/"><img src="/images/logo.svg" alt="Logo" /></Link>
            </div>
            <div className="cstm-heading site-heading">
              <h1>Vous avez oublié votre mot de passe?</h1>
            </div>
          </div>
        </div>

        <div className="section mycstm-sec">
          <div className="section-inner">
            <div className="grid-row column">

              <div className="gridBox">
                <h2>Vous avez un compte?</h2>
                <p>Connectez-vous pour accéder à vos guides et ressources.</p>
                <Link to="/login"><button className="cstmBtn" type="button">
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                    <path d="M10.9992 13.3486L10.4032 13.9462L11.5968 15.1398L12.1944 14.5438L10.9992 13.3486ZM14.9731 10.5699L15.5707 11.1675L16.1667 10.5699L15.5707 9.97227L14.9731 10.5699ZM12.1944 6.59592L11.5968 6L10.4032 7.19354L10.9992 7.79115L12.1944 6.59592ZM12.1944 14.5438L15.5707 11.1675L14.3755 9.97227L10.9992 13.3486L12.1944 14.5438ZM15.5707 9.97227L12.1944 6.59592L10.9992 7.79115L14.3755 11.1675L15.5707 9.97227ZM14.9731 9.7258H4V11.414H14.9731V9.7258Z" fill="#2A2A2A" />
                  </svg>
                  &nbsp;Se connecter
                  </button>
                </Link>
              </div>

              <div className="gridBox-middle">
                <h6>Ou</h6>
              </div>

              <div className="gridBox">
                <h2>Vous êtes nouveau ici?</h2>
                <p>Inscrivez-vous pour découvrir nos guides comptables.</p>
                <Link to="/signup"> <button className="cstmBtn transbtn" type="button">
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
                    <path d="M10.9992 13.3486L10.4032 13.9462L11.5968 15.1398L12.1944 14.5438L10.9992 13.3486ZM14.9731 10.5699L15.5707 11.1675L16.1667 10.5699L15.5707 9.97227L14.9731 10.5699ZM12.1944 6.59592L11.5968 6L10.4032 7.19354L10.9992 7.79115L12.1944 6.59592ZM12.1944 14.5438L15.5707 11.1675L14.3755 9.97227L10.9992 13.3486L12.1944 14.5438ZM15.5707 9.97227L12.1944 6.59592L10.9992 7.79115L14.3755 11.1675L15.5707 9.97227ZM14.9731 9.7258H4V11.414H14.9731V9.7258Z" fill="#2A2A2A" />
                  </svg>
                  &nbsp;S’inscrire
                  </button>
                </Link>
              </div>

            </div>
          </div>
        </div>

        <div className="section fooSection">
          <div className="section-inner">
            <p className="footerText">
              © Groupe GD Inc. Tous droits réservés. Pour en savoir plus, visitez notre <a href="#">site web principal.</a>
            </p>
          </div>
        </div>

      </div>
    </div>
    </>
  );
};

export default Home;
