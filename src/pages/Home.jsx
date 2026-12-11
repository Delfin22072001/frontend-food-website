import hero from '../assets/images/hero-image.png'
import chef from '../assets/images/chef-image.jpeg'
import PopularDishes from '../components/PopularDishes'
import Reviews from '../components/Reviews';
import {Link} from 'react-router-dom'

export default function Home({ data }) {

  const whyUs = [
    { title: "Cooked Fresh to Order", text: "Nothing is pre-made or reheated." },
    { title: "Quality Ingredients", text: "Fresh vegetables, quality meat and real spices." },
    { title: "Hygienic Kitchen", text: "Prepared and packed with strict hygiene." },
    { title: "Reliable Delivery", text: "Hot food, packed to stay fresh." },
  ];

  return (
    <>
      <main>
        <section>
          <div className="container home-page pt-4">
            <div className="row align-items-center">
              <div className="col-md-6 col-sm-12">
                <h5 className="title-text fs-6">Cloud Kitchen</h5>
                <h1>Hot, Fresh & <span className="title-text">Full of Flavour</span></h1>
                <p className="my-4">Freshly cooked meals prepared in our kitchen and delivered hot to your door. Order online in just a few clicks.</p>
                <div className="d-flex gap-3">
                  <a href="#menu" className="my-btn">Explore Menu</a>
                </div>
                <div className="icons d-flex flex-wrap gap-3 my-5">
                  <span><i className="fa-solid fa-motorcycle"></i> Fast Delivery</span>
                  <span><i className="fa-solid fa-utensils"></i> Freshly Cooked</span>
                  <span><i className="fa-regular fa-credit-card"></i> Easy Online Payment</span>
                </div>
              </div>

              <div className="hero-image col-md-6 col-sm-12">
                <img src={hero} alt="Chicken biryani with roasted drumsticks in a black bowl" />
              </div>
            </div>
          </div>
        </section>

        <section className="container" id="menu">
          <h2>Popular Dishes</h2>
          <div className="view-menu-btn me-3 mt-4">
            <Link to="/menu" className='my-btn'>View All Menu</Link>
          </div>
          <div className="dishes-container d-flex flex-wrap gap-4 mt-5">
            {
              data.map((dishes) => (
                <PopularDishes key={dishes.id} {...dishes} />
              ))
            }
          </div>
        </section>

        <section className="container">
          <h2>Why Spice Haven</h2>
          <div className="row align-items-center">
            <div className="col-md-6">
              {
                whyUs.map((item, index) => (
                  <div key={index} className="spice-haven my-5 pt-3 d-flex">
                    <span className="spice-number">{String(index + 1).padStart(2, 0)}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))
              }
            </div>

            <div className="chef-image col-md-6">
              <img src={chef} alt="Smiling chef holding a freshly prepared dish" width={500} />
            </div>
          </div>
        </section>

        <section className="container">
          <Reviews/>
        </section>
      </main>
    </>
  )
}
