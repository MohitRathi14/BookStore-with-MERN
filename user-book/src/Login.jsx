import { Modal, Form, Button } from 'react-bootstrap'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
const apiUrl = import.meta.env.VITE_API_URL;
function Login() {
    let navigate = useNavigate();
    let [show, setShow] = useState(true)
    let [login, setLogin] = useState(true)
    let [signup, setSignUp] = useState(false)
    let [title, setTitle] = useState('Login')
    let [firstName, setFirstName] = useState('')
    let [lastName, setLastName] = useState('')
    let [signUpEmail, setSignUpEmail] = useState('')
    let [signUpPassword, setSignUpPassword] = useState('')
    let [showOtpContent, setshowOtpContent] = useState(false)
    let [loginEmail, setLoginEmail] = useState('')
    let [loginPassword, setLoginPassword] = useState('')
    let [otpsent, setOtpSent] = useState(0)
    let [otpEntered, setOtpEntered] = useState(0)
    let [showSuccessOtpMessage, setshowSuccessOtpMessage] = useState(false)
    let [showfailureOtpMessage, setshowfailureOtpMessage] = useState(false)
    let [disbledSignUpButton, setDisabledSignUpButton] = useState(true)
    function handleClose() {
        setShow(false)
    }
    function doSignUp() {
        let data = {
            firstName: firstName,
            lastName: lastName,
            email: signUpEmail,
            password: signUpPassword
        }
        axios({
            url: apiUrl + '/add/user',
            method: 'post',
            data: data
        }).then((result) => {
            if (result.data.success) {
                alert('Login Sucessfull')
            }
            showLoginModal()
        }).catch((err) => {
            alert(err)
        })
    }
    function doLogin() {
        let data = {
            email: loginEmail,
            password: loginPassword
        }
        axios({
            url: apiUrl + '/user/login',
            method: 'post',
            data: data
        }).then((result) => {
            if (result.data.success) {
                alert('Login Successful')
                localStorage.setItem('name', result.data.data.name)
                localStorage.setItem('email', result.data.data.email)
                localStorage.setItem('token', result.data.data.token)
                setShow(false)
                //navigate('/')
                window.location.reload()
            }
        }).catch((err) => {
            alert(err)
        })
    }
    function showSignupModal() {
        setLogin(false)
        setSignUp(true)
        setTitle('Sign Up')
    }
    function showLoginModal() {
        setLogin(true)
        setSignUp(false)
        setTitle('Login')
    }
    function sendOtp() {
        let data = {
            email: signUpEmail
        }
        axios({
            url: apiUrl + '/send/otp/for/signup',
            method: 'post',
            data: data
        }).then((result) => {
            if (result.data.success) {
                setshowOtpContent(true)
                setOtpSent(result.data.data)
            }
        }).catch((err) => {
            console.log(err)
        })
    }
    function verifyOtp() {
        if (parseInt(otpsent) === parseInt(otpEntered)) {
            setshowSuccessOtpMessage(true)
            setshowOtpContent(false)
            setDisabledSignUpButton(false)
        } else {
            setshowfailureOtpMessage(true)
        }
    }
    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {login &&
                    <Form>
                        <Form.Group>
                            <Form.Label>Email</Form.Label>
                            <Form.Control type='email' placeholder='Type Email Here' onChange={(e) => setLoginEmail(e.target.value)}></Form.Control>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Password</Form.Label>
                            <Form.Control type='password' placeholder='Type Password Here' onChange={(e) => setLoginPassword(e.target.value)}></Form.Control>
                        </Form.Group>
                        <Button className='mt-2' variant='success' onClick={doLogin}>Login</Button>
                        <p>Do you hava account ? <span className='text-danger' onClick={showSignupModal}> Sign up </span></p>
                    </Form>
                }
                {
                    signup &&
                    <Form>
                        <Form.Group>
                            <Form.Label>First Name</Form.Label>
                            <Form.Control type='Text' placeholder='Type First Name Here' onChange={(e) => setFirstName(e.target.value)}></Form.Control>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Last Name</Form.Label>
                            <Form.Control type='Text' placeholder='Type Last Name Here' onChange={(e) => setLastName(e.target.value)}></Form.Control>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Email</Form.Label>
                            <Form.Control type='email' placeholder='Type Email Here' onChange={(e) => setSignUpEmail(e.target.value)}></Form.Control>
                        </Form.Group>
                        <Button className='mt-2' variant='success' onClick={sendOtp}>Verify Email</Button>
                        {
                            showOtpContent &&

                            <Form.Group>
                                <p className='text-success'> OTP has been on sent on above entered email</p>
                                <Form.Label>Enter OTP</Form.Label>
                                <Form.Control type='Text' placeholder='Type OTP here' onChange={(e) => setOtpEntered(e.target.value)}></Form.Control>
                                <Button className='mt-2' variant='warning' onClick={verifyOtp}>Verify OTP</Button>

                            </Form.Group>
                        }

                        {showSuccessOtpMessage && <span className='text-success'>Email Verified Sucessfully</span>}
                        {showfailureOtpMessage && <span className='text-danger'>Incorrect OTP</span>}

                        <Form.Group>
                            <Form.Label>Password</Form.Label>
                            <Form.Control type='password' placeholder='Type Password Here' onChange={(e) => setSignUpPassword(e.target.value)}></Form.Control>
                        </Form.Group>
                        <Button className='mt-2' variant='success' onClick={doSignUp} disabled={disbledSignUpButton}>SignUp</Button>
                        <p> <span className='text-danger' onClick={showLoginModal}> Login </span></p>
                    </Form>
                }
            </Modal.Body>
        </Modal>

    )
}
export default Login