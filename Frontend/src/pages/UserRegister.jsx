import React , { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'



const UserRegister = () => {
  const [firstname, setfirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate=useNavigate()

  const submitHandler=async(e)=>{
    e.preventDefault()
    if(!firstname||!email||!password){
      setError('Please fill all fields')
      return
    }
    setLoading(true)
      try {
        const response=await axios.post(`${import.meta.env.VITE_BASE_URL}/api/user/register`,{
          fullname:{
            firstname:firstname,
            lastname:lastname
          },
          email:email,
          password:password
        })
      
        if(response.status===200){
          setSuccess(true)
          navigate('/login')
          setSuccess('')
          setError('')
          setfirstname('')
          setLastname('')
          setEmail('')
          setPassword('')
          setLoading(false)
        }
      } 
      catch (error) {
        if (error.response && error.response.status===401){
          setError(error.response.data.message)
          setLoading(false)
          setSuccess(false)

        }
        else{
       setError('an error occured .Please try again!')
        setLoading(false)
        }
       
      }
    

  }
  return (
    <div className='p-3 pt-5 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center'>
      <form action="" disabled={loading} onSubmit={submitHandler} className='flex flex-col gap-5 max-w-md bg-white rounded-2xl p-6 shadow-2xl'>
      <p className='text-2xl font-medium text-center'>Register to URL-shortener</p>
        <div> <p className='font-medium ml-2 '>Name</p>
          <div className='flex items-between w-full h-[fit-content] justify-center gap-3'>
            <input value={firstname}  onChange={(e)=>{setfirstname(e.target.value)}} className='focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 w-1/2 border-1 border-gray-500 rounded-md pl-3 pr-3 pb-1.5 pt-1.5 ' type="text" placeholder='firstname' />
            <input value={lastname}  onChange={(e)=>{setLastname(e.target.value)}} className='focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 w-1/2 border-1 border-gray-500 rounded-md pl-3 pr-3 pb-1.5 pt-1.5 ' type="text" placeholder='lastname' />
          </div></div>

        <div> <p className='font-medium ml-2 '>E-mail</p>
          <div className=' w-full h-[fit-content]  gap-3'>
            <input type='email' value={email} onChange={(e)=>{setEmail(e.target.value)}} className='focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 w-full border-1 border-gray-500 rounded-md pl-3 pr-3 pb-1.5 pt-1.5 ' placeholder='abc@example.com' />
          </div></div>

        <div><p className='font-medium ml-2 '>Password</p>
          <div className=' w-full h-[fit-content]  gap-3 '>
            <input value={password} onChange={(e)=>{setPassword(e.target.value)}} className='focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 w-full border-1 border-gray-500 rounded-md pl-3 pr-3 pb-1.5 pt-1.5 ' type="password" placeholder='********' />
          </div></div>

        <button
        type='submit'
           disabled={loading}
           className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-2 rounded-lg transition-colors duration-200 flex items-center justify-center'>
         { loading? "Creating.." :"Register"}
        </button>
      </form>
      <div>
        {error && <p className='text-red-500 text-center mt-3'>{error}</p>}
        {success && <p className='text-red-500 text-center mt-3'>Registration successful!</p>}
      </div>
    </div>
  )
}

export default UserRegister
