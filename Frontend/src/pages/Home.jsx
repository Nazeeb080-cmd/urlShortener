import React, { useState } from 'react'

import UrlForm from '../Components/UrlForm'
import Navbar from '../Components/Navbar'


const Home = () => {
  const [originalUrl, setOriginalUrl] = useState('')
  const [shortUrl, setShortUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4 ">
      <Navbar/>
      <UrlForm originalUrl={originalUrl} setOriginalUrl={setOriginalUrl} shortUrl={shortUrl} setShortUrl={setShortUrl} loading={loading} setLoading={setLoading} error={error} setError={setError} copied={copied} setCopied={setCopied} />
    </div>
  )
}

export default Home
