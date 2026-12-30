import { Link } from "react-router"
import { House, LayoutDashboard, LogIn, ShoppingCart, UserPlus } from "lucide-react"

export default function MobileMenu() {
  return (
    <div>
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[500px] px-5 pb-5">
        <div className="border rounded-4xl flex justify-around py-5 items-center">
          <div>
            <Link to="/">
              <House />
            </Link>
          </div>
          <div>
            <Link to="/categories">
              < LayoutDashboard />
            </Link>
          </div>
          <div>
            <Link to="/cart">
              <ShoppingCart />
            </Link>
          </div>
          <div>
            <Link to="/login">
              <LogIn />
            </Link>
          </div>
          <div>
            <Link to="/register">
              <UserPlus />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
