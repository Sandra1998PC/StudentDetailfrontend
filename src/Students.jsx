import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import { addStudentData, getAllStudentsAPI, getAParticularStudentAPI, removeStudent, updateStudentData } from './Services/allAPI';
import Swal from 'sweetalert2'

function Students() {
    const [show, setShow] = useState(false);
    const [studentData, setStudentData] = useState({ name: "", stdClass: "", location: "" })
    const [allStudentDetails, setAllStudentDetails] = useState([])
    const [mode, setMode] = useState("")
    const [idShow, setId] = useState()
    const [loading, setLoading] = useState(false)
    const [loadingModal, setLoadingModal] = useState(false)
    const [loadingOth, setLoadingOth] = useState(false)

    const handleClose = () => {
        setShow(false)
        setStudentData({ name: "", stdClass: "", location: "" })
        setId()
    };

    const handleShow = async () => {
        setShow(true)
    };

    const handleStudentData = async () => {
        const { name, stdClass, location } = studentData
        if (name && stdClass && location) {
            try {
                setLoadingOth(true)
                const result = await addStudentData(studentData)
                console.log(`result : `, result)
                if (result.status == 201) {
                    Swal.fire({
                        title: "Student Details Added Successfully",
                        icon: "success"
                    });
                }
                else {
                    Swal.fire({
                        title: "Something went wrong!!!",
                        icon: "error"
                    });
                }
            }
            catch (error) {
                Swal.fire({
                    title: `${error}`,
                    icon: "error"
                });
            }
            finally{
                setLoadingOth(false)
            }

        }
        else {
            Swal.fire({
                title: "Fill the data completely!!!",
                icon: "error"
            });
        }
        setStudentData({ name: "", stdClass: "", location: "" })
        handleClose()
        getAllStudDetails()
    }

    const getAllStudDetails = async () => {
        try {
            setLoading(true)
            const allStudDtl = await getAllStudentsAPI()
            console.log("allStudDtl : ", allStudDtl)
            if (allStudDtl.status == 200) {
                setAllStudentDetails(allStudDtl.data)
            }
            else {
                Swal.fire({
                    title: "Something went wrong!!!",
                    icon: "error"
                });
            }
        }
        catch (error) {
            Swal.fire({
                title: `${error}`,
                icon: "error"
            });
        }
        finally{
            setLoading(false)
        }
    }

    const updateStudentDetail = async () => {
        try {
            setLoadingOth(true)
            const result = await updateStudentData(studentData, idShow)
            console.log("Updated Data : ", result)
            if (result.status == 200) {
                Swal.fire({
                    title: "Data Updated Successfully",
                    icon: "success"
                });
            }
            else {
                Swal.fire({
                    title: "Something went wrong!!!",
                    icon: "error"
                });
            }
        }
        catch (error) {
            Swal.fire({
                title: `${error}`,
                icon: "error"
            });
        }
        finally{
            setLoadingOth(false)
        }
        handleClose()
        getAllStudDetails()
        setId()
    }

    const deleteData = async (delId) => {
        try {
            setLoadingOth(true)
            const result = await removeStudent(delId)
            console.log("Delete Data : ", result)
            if (result.status == 200) {
                Swal.fire({
                    title: "Data Deleted Successfully",
                    icon: "success"
                });
            }
            else {
                Swal.fire({
                    title: "Something went wrong!!!",
                    icon: "error"
                });
            }
            setLoadingOth(false)
        }
        catch (error) {
            Swal.fire({
                title: `${error}`,
                icon: "error"
            });
        }
        getAllStudDetails()
    }

    const editStudentData = async (id) => {
        try {
            setId(id)
            console.log("Edit Data id : ", id)
            setLoadingModal(true)
            const result = await getAParticularStudentAPI(id)
            console.log("Particular Student Detail : ", result)
            if (result.status == 200) {
                const editData = result.data
                setStudentData({ ...studentData, name: editData.name, stdClass: editData.stdClass, location: editData.location })
                handleShow()
            }
            else {
                Swal.fire({
                    title: "Something went wrong!!!",
                    icon: "error"
                });
            }
            setLoadingModal(false)
        }
        catch (error) {
            Swal.fire({
                title: `${error}`,
                icon: "error"
            });
        }
    }

    useEffect(() => {
        getAllStudDetails()
    }, [])

    useEffect(() => {
        console.log("Updated idShow:", idShow)
    }, [idShow])

    console.log(studentData)
    return (
        <div>
            <div className="container">
                <h1 className="text-center fw-bold fs-3 mt-5">Manage Students</h1>
                <div className="d-flex justify-content-center my-5">
                    <button className="btn btn-outline-primary" onClick={handleShow}>Add Students</button>
                </div>
                <div>
                    <div className="row">

                        {
                            loading ? (
                                <div className='overlayLoader'>
                                    <div className="d-flex justify-content-center mt-5">
                                        <div className="spinner-border text-primary" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                    </div>
                                </div>
                            ) :
                                allStudentDetails?.length > 0 ?
                                    allStudentDetails?.map((std, index) => (
                                        <div className="col-lg-3 col-md-6 col-sm-12 mb-3" key={index}>
                                            <Card style={{ width: '100%' }}>
                                                <Card.Body>
                                                    <Card.Title>{std.name}</Card.Title>
                                                    <Card.Text>
                                                        Class : {std.stdClass}
                                                    </Card.Text>
                                                    <Card.Text>
                                                        Location : {std.location}
                                                    </Card.Text>
                                                    <div className="d-flex justify-content-evenly mt-2">
                                                        <button className="btn btn-outline-warning" onClick={() => editStudentData(std.id)}>Edit</button>
                                                        <button className="btn btn-outline-danger" onClick={() => deleteData(std.id)}>Delete</button>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        </div>
                                    ))
                                    :
                                    <h3 className='text-center'>No Students Added Yet !!!</h3>
                        }
                    </div>
                </div>
            </div>
            <div>

                {
                    loadingModal ? (
                        <div className='overlayLoader'>
                            <div className="d-flex justify-content-center mt-5">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </div>
                        </div>
                    ) : (<Modal show={show} onHide={handleClose}>
                        <Modal.Header closeButton>
                            {idShow ?
                                <Modal.Title>Edit Student Details</Modal.Title>
                                :
                                <Modal.Title>Add Student Details</Modal.Title>
                            }
                        </Modal.Header>
                        <Modal.Body>
                            <div>
                                <label htmlFor="">Student Name</label>
                                <input type="text" placeholder='Enter Student Name!!!' className='form-control' onChange={(e) => { setStudentData({ ...studentData, name: e.target.value }) }}
                                    value={studentData?.name} />
                            </div>
                            <div>
                                <label htmlFor="">Student Class</label>
                                <input type="text" placeholder='Enter Student Class!!!' className='form-control' onChange={(e) => { setStudentData({ ...studentData, stdClass: e.target.value }) }}
                                    value={studentData?.stdClass} />
                            </div>
                            <div>
                                <label htmlFor="">Student Location</label>
                                <input type="text" placeholder='Enter Student Location!!!' className='form-control' onChange={(e) => { setStudentData({ ...studentData, location: e.target.value }) }}
                                    value={studentData?.location} />
                            </div>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={handleClose}>
                                Close
                            </Button>
                            {idShow ? (
                            <Button onClick={updateStudentDetail}>Update</Button>
                            ) : (
                            <Button onClick={handleStudentData}>Add Student</Button>
                            )}

                        </Modal.Footer>
                    </Modal>)}
            </div>
            {
                loadingOth ? (
                    <div className='overlayLoader'>
                        <div className="d-flex justify-content-center mt-5">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    </div>
                ) : ''
            }
        </div>
    )
}

export default Students
