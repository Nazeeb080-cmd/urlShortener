import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Navbar from './Navbar'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const UserUrls = () => {
  const [urls, setUrls] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(null)
  const { isAuthenticated } = useSelector(state => state.auth)

  useEffect(() => {
    const fetchUserUrls = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/user/urls`, {
          withCredentials: true
        })
        setUrls(response.data.urlList || [])
        setLoading(false)
      } catch (err) {
        
        setError('Failed to load your URLs. Please try again later.')
        setLoading(false)
      }
    }

    if (isAuthenticated) {
      fetchUserUrls()
    }
  }, [isAuthenticated])

  const handleCopy = async (url, index) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(index)
      setTimeout(() => setCopied(null), 2000)
    } catch (err) {
      console.error('Failed to copy URL:', err)
      alert('Failed to copy URL. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navbar />
        <div className="flex justify-center items-center h-[80vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8 overflow-scroll ">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Your Shortened URLs</h1>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {!loading && urls.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <img 
              src="https://illustrations.popsy.co/amber/digital-nomad.svg" 
              alt="No URLs found" 
              className="w-64 h-64 mx-auto mb-6"
            />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">No URLs shortened yet</h2>
            <p className="text-gray-500 mb-6">Start shortening URLs to see them listed here.</p>
            <Link 
              to="/dashboard" 
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              Shorten a URL
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md overflow-scroll">
            <table className="min-w-full divide-y divide-gray-200 table-auto">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Original URL</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Short URL</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {urls.map((url, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 truncate max-w-xs">
                      {url.originalUrl}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-500">
                      <a href={`${import.meta.env.VITE_BASE_URL}/${url.shortUrl}`} target="_blank" rel="noopener noreferrer">
                        {`${import.meta.env.VITE_BASE_URL.replace('http://', '').replace('https://', '')}/${url.shortUrl}`}
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(url.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleCopy(`${import.meta.env.VITE_BASE_URL}/${url.shortUrl}`, index)}
                        className="text-blue-600 hover:text-blue-900 mr-4"
                      >
                        {copied === index ? 'Copied!' : 'Copy'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserUrls
