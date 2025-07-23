import { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUser } from '../store/slices/authslice.js'
import {  useNavigate } from 'react-router'

axios.defaults.withCredentials=true

const UserLogin = () => {
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const navigate = useNavigate()

  const dispatch = useDispatch()
  const setUserData = (user) => {
    dispatch(setUser(user))
  }

  const submitHandler = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    if (!email || !password) {
  
      setError('please fill all fields')
      setIsLoading(false)
      setSuccess(false)
      return
    }
    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/user/login`, {
        email: email,
        password: password
      },
        {
          withCredentials: true
        }
      )
      if (response.status === 200) {
        
        setUserData(response.data.user.fullname)
        setSuccess(true)
        setError('')
        setIsLoading(false)
        navigate('/')
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        setError("Invalid credentials or user not found")
      } else {
        setError("An error occurred. Please try again.")
      }
      setIsLoading(false)
      setSuccess(false)
      setEmail('')
      setPassword('')
    }
  }
  return (
    <div className='p-3 pt-5 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center'>
      <form action="" disabled={isLoading} onSubmit={submitHandler} className='flex flex-col gap-5 w-[448px] max-w-md bg-white rounded-2xl p-6 shadow-2xl'>
        <p className='text-2xl font-medium text-center'>Login to URL-shortener</p>
        <div> <p className='font-medium ml-2 '>E-mail</p>
          <div className=' w-full h-[fit-content]  gap-3'>
            <input type='email' value={email} onChange={(e) => { setEmail(e.target.value) }} className='w-full border-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 border-gray-500 rounded-md pl-3 pr-3 pb-1.5 pt-1.5 ' placeholder='abc@example.com' />
          </div></div>
        <div><p className='font-medium ml-2 '>Password</p>
          <div className=' w-full h-[fit-content]  gap-3'>
            <input value={password} onChange={(e) => { setPassword(e.target.value) }} className='w-full border-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 border-gray-500 rounded-md pl-3 pr-3 pb-1.5 pt-1.5 ' type="password" placeholder='********' />
          </div></div>
        <button disabled={isLoading}
        type='submit'
          className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-2 rounded-lg transition-colors duration-200 flex items-center justify-center'>
         { isLoading? "Logging in...":'Login'}
        </button>
      </form>
      <div className='w-[448px] max-w-md mt-5 inline'>
        {error && <p className='text-red-500 text-center mt-3'>{error}</p>}
        {success && <p className='text-green-500 text-center mt-3'>Login successful!</p>}
      </div>
    </div>
  )
}

export default UserLogin
