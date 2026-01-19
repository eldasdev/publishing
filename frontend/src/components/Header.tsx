import { Link, useNavigate } from 'react-router-dom'
import { Search, Menu, User, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useUser, useLogout } from '../hooks'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const navigate = useNavigate()

  const { data: user, isLoading: userLoading } = useUser()
  const isAuthenticated = !!user
  const logout = useLogout()

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-slate-900 rounded"></div>
            <span className="text-xl font-bold text-slate-900">Academic Press</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/publications" className="text-slate-700 hover:text-slate-900 font-medium">
              Publications
            </Link>
            <Link to="/collections" className="text-slate-700 hover:text-slate-900 font-medium">
              Collections
            </Link>
            <Link to="/authors" className="text-slate-700 hover:text-slate-900 font-medium">
              Authors
            </Link>
          </nav>

          {/* Search and User Menu */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <button className="p-2 text-slate-600 hover:text-slate-900">
              <Search className="w-5 h-5" />
            </button>

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-md hover:bg-slate-100"
                >
                  <User className="w-5 h-5" />
                  <span className="text-sm font-medium">{user?.full_name || 'User'}</span>
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-slate-200 py-1">
                    <Link
                      to="/dashboard"
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      My Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      Profile Settings
                    </Link>
                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                      onClick={() => {
                        logout()
                        setIsUserMenuOpen(false)
                      }}
                    >
                      <LogOut className="w-4 h-4 inline mr-2" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-4">
                <Link to="/login" className="text-slate-700 hover:text-slate-900 font-medium">
                  Sign in
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Sign up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-slate-600 hover:text-slate-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-200 py-4">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/publications"
                className="text-slate-700 hover:text-slate-900 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Publications
              </Link>
              <Link
                to="/collections"
                className="text-slate-700 hover:text-slate-900 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Collections
              </Link>
              <Link
                to="/authors"
                className="text-slate-700 hover:text-slate-900 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Authors
              </Link>
              {isAuthenticated && (
                <Link
                  to="/dashboard"
                  className="text-slate-700 hover:text-slate-900 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Dashboard
                </Link>
              )}
              {!isAuthenticated && (
                <div className="flex flex-col space-y-2 pt-4 border-t border-slate-200">
                  <Link
                    to="/login"
                    className="text-slate-700 hover:text-slate-900 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    className="btn btn-primary w-full text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}