import axios from "axios";
import { useState } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";

export const AdminContext=createContext()
const AdminContextProvider=(props)=>{
    const [adminToken,setAdminToken]=useState(localStorage.getItem('adminToken')?localStorage.getItem('adminToken'):'')
    const [appointments,setAppointments]=useState([])
    const [dashData,setDashData]=useState(false)
    const backendUrl=import.meta.env.VITE_BACKEND_URL || "https://prescripto-7t3n.onrender.com"

    //to get all doctors data
const [doctors,setDoctors]=useState([])    
    const getAllDoctors=async()=>{
        try {
            const {data}=await axios.get(backendUrl+'/api/admin/all-doctors',{headers:{admintoken:adminToken}})
            if(data.success){
                setDoctors(data.doctors)
                console.log(data.doctors)
                
            }
            else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    const changeAvailability=async(docId)=>{
        try {
            const {data}=await axios.put(backendUrl+"/api/admin/change-availability",{docId},{headers:{admintoken:adminToken}})
            if(data.success){
                toast.success(data.message)
                //to update data
                getAllDoctors()
            }
            else{
                toast.error(data.message)
            }
        }  catch (error) {
            toast.error(error.message)
        }
    }
    const getAllAppointments=async () => {
        try {
          const {data}  =await axios.get(backendUrl+"/api/admin/appointments",{headers:{admintoken:adminToken}})
          if(data.success){
            setAppointments(data.appointments)
            console.log(data.appointments);
            
          }
          else{
            toast.error(data.message)
          }
        }  catch (error) {
            toast.error(error.message)
        }
    }
    const cancelAppointment=async (appointmentId) => {
        try {
            const {data}=await axios.post(backendUrl + "/api/admin/cancel-appointments",{appointmentId},{headers:{admintoken:adminToken}})
            if(data.success){
                toast.success(data.message)
                getAllAppointments()
            }
          else{
            toast.error(data.message)
          }
        }  catch (error) {
            toast.error(error.message)
        }
    }
    const getDashData=async () => {
        try {
           const {data} =await axios.get(backendUrl + "/api/admin/dashboard",{headers:{admintoken:adminToken}})
           if(data.success){
            setDashData(data.dashData)
           }  else{
            toast.error(data.message)
          }
        }catch (error) {
            toast.error(error.message)
        }
    }
    const value={
        adminToken,setAdminToken,backendUrl,doctors,getAllDoctors,changeAvailability,getAllAppointments,appointments,cancelAppointment,dashData,getDashData
    }
    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}
export default AdminContextProvider