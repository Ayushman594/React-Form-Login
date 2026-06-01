import { useNavigate } from "react-router-dom"
const Dashboard = () => {
  const navigate=useNavigate();
  return (
    <>
      <nav>
        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Your Applications</li>
        </ul>
        <button onClick={()=>navigate('/login')}>Log Out</button>
      </nav>

      <section className="dashboard">
        <h3>Welcome, User Ayushman</h3>
      </section>
    </>
  )
}

export default Dashboard
