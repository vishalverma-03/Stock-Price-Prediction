import axios from 'axios'
import {useEffect} from 'react'
import axiosInstance from '../../axiosInstance'

const Dashboard = () => {
    useEffect(()=>{
        const fetchProtectedData = async () =>{
            try{
                const response = await axiosInstance.get('/protected-view/');
                // console.log('Success: ', response.data.message);
                // console.log('Protected Data:', response.data.username);

            }catch(error){
                console.log('error here');
                console.error('Error fetching data:', error)
            }
        }
        fetchProtectedData();
    }, [])
  return (
    <div className='text-light container'>Dashboard</div>
  )
}

export default Dashboard