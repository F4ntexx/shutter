import { Categories } from "./components/Categories";
import nudeCategories from "./assets/image/nudeCategory.png";
import fashionCategories from "./assets/image/fashionCategory.png";
import portraitCategories from "./assets/image/portraitCategory.png";
import fineArtCategories from "./assets/image/fineArtCategory.png";
import "./App.css";

function App() {
  return (
    <>
      <div className="pageOne">
        <header>
          <nav className="main-nav hamburger-menu">
            <input id="menu__toggle" type="checkbox" />
            <label className="menu__btn" for="menu__toggle">
              <span></span>
            </label>

            <ul className="menu__box">
              <li>
                <a className="menu__item" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="menu__item" href="#aboutTheProduct">
                  about the product
                </a>
              </li>
              <li>
                <a className="menu__item" href="#">
                  style photo
                </a>
              </li>
              <li>
                <a className="menu__item" href="#">
                  project
                </a>
              </li>
            </ul>
          </nav>
          <div className="logotype">shttr</div>
        </header>
        <div className="title">
          <h1>shutter</h1>
        </div>
      </div>
      <div className="aboutTheProduct" id="aboutTheProduct">
        <div className="titleAbout">
          <p>You are made for</p>
        </div>
        <div className="subtitleAbout">
          <p>the best representation of you at your best - beauty</p>
        </div>
        <div className="textContentAbout">
          <p>
            Where your personality meets professional artistry. In our studio,
            every frame is a collaboration between your unique energy and our
            creative vision. We provide the expertise to ensure your story is
            told with elegance, precision, and a touch of timeless art.
          </p>
        </div>
        <div className="sectionAbout">
          <div className="circleAbout"></div>
          <p className="aboutText">about the product</p>
        </div>
      </div>
      <div className="styleContainer">
        <div className="styleSection">
          <Categories styleSection="fashion" image={fashionCategories} />
          <Categories styleSection="portrait" image={portraitCategories} />
          <Categories styleSection="fine art" image={fineArtCategories} />
          <Categories styleSection="nude" image={nudeCategories} />
        </div>
        <div className="sectionAbout">
          <div className="circleAbout"></div>
          <p className="aboutText">style photo</p>
        </div>
      </div>
    </>
  );
}

export default App;
