import {Link} from 'react-router-dom'
const Home = () => {
  return (
    <>
    <section>
      <h3>Welcome to home page</h3>
      <Link to="/login">Click on this link to visit Login Page </Link>
    </section>
    </>
  )
}

export default Home
