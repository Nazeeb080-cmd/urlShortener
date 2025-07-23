import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUser } from '../store/slices/authslice.js'

const AuthComponent = ({ children }) => {
    const dispatch = useDispatch()

    useEffect(() => {
        const auth = async () => {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/user/me`, {
                withCredentials: true
            })

            console.log(response)
            if (response.status === 200) {
                dispatch((setUser(response.data.user.fullname)))
            }
        }
        auth()
    }, [])
    return children
}

export default AuthComponent
