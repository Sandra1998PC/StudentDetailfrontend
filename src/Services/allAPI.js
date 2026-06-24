import axiosConfig from "./axiosConfig"; 

const serverURL = "https://studentdetailserver.onrender.com"

// add Student data

export const addStudentData = async (data) => {
    return await axiosConfig("POST",`${serverURL}/students`,data)
}

//get all student

export const getAllStudentsAPI = async () => {
    return await axiosConfig("GET",`${serverURL}/students`,"")
}

//get a particular student

export const getAParticularStudentAPI = async (id) => {
    return await axiosConfig("GET",`${serverURL}/students/${id}`,"")
}

// update Student

export const updateStudentData = async (data,id) => {
    return await axiosConfig("PUT",`${serverURL}/students/${id}`,data)
}

// delete Student

export const removeStudent = async (id) => {
    return await axiosConfig("DELETE",`${serverURL}/students/${id}`,"")
}