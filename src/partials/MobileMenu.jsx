import { Link } from "react-router"
import { House, LogIn, Person } from "lucide-react"

export default function MobileMenu() {
  return (
    <div>
      <div className="fixed bottom-0 w-full p-5">
        <div className="border rounded-4xl flex justify-around py-5 items-center">
          <div>
            <Link to="/">
              <House />
            </Link>
          </div>
          <div>
            <Link to="/login">
              <LogIn />
            </Link>
          </div>
          <div>
            <Link to="/register">
              <Person />
            </Link>
          </div>
          <div>
            <Link to="/">
              <House />
            </Link>
          </div>
          <div>
            <Link to="/">
              <House />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
