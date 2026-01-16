import { Container, Row, Col, Form, Button } from "react-bootstrap"
import { useSelector, useDispatch } from "react-redux"
import { useEffect, useState } from "react"
import { loadStripe } from '@stripe/stripe-js'
import axios from 'axios'
const apiUrl = import.meta.env.VITE_API_URL;
function Checkout() {

    const { products } = useSelector((state) => state.cart)
    let [totalCost, setTotalCost] = useState(0)
    let [firstName, setFirstName] = useState('');
    let [lastName, setLastName] = useState('');
    let [email, setEmail] = useState('')
    let [mobNo, setMobNo] = useState('')
    let [addressLine1, setAddressLine1] = useState('')
    let [addressLine2, setAddressLine2] = useState('')
    let [city, setCity] = useState('')
    let [state, setState] = useState('')
    let [country, setCountry] = useState('')
    let [zipCode, setZipCode] = useState('')
    useEffect(() => {
        let name = localStorage.getItem('name')
        let customerEmail = localStorage.getItem('email');
        setFirstName(name)
        setEmail(customerEmail)
        let price = 0
        totalCost = 0
        for (let i = 0; i < products.length; i++) {
            price = products[i].DiscountDetail.length > 0 ? products[i].DiscountDetail[0].finalPrice : products[i].originalPrice
            totalCost = totalCost + price
        }
        setTotalCost(totalCost)
    }, [])
    async function goToBuy() {
        let token
        token = localStorage.getItem('token')
        if (token) {
            let data = {
                firstName: firstName,
                lastName: lastName,
                email: email,
                mobNo: mobNo,
                addressLine1: addressLine1,
                addressLine2: addressLine2,
                city: city,
                state: state,
                country: country,
                zipCode: zipCode
            }
            const stripe = await loadStripe('pk_test_51SPPO91m1xagqq1KEfIHCEmHCmydtoD6IofvZIcI7k9LTcELs6sCmcTpz2Ii5u1NGbsNEjB5aFSYVg7QQv0BCMwk00NwONHYCK')
            let tokenSend = 'Bearer' + ' ' + localStorage.getItem('token')
            const headers = {
                'Content-Type': 'application/json',
                authorization: tokenSend
            }
            let cart = [];
            for (let i = 0; i < products.length; i++) {
                cart.push(products[i])
            }
            let body = {
                products: cart,
                data: data
            }
            axios({
                url: apiUrl + '/checkout',
                method: 'post',
                data: body,
                headers: headers
            }).then((result) => {
                window.location.href = result.data.data
            }).catch((err) => {
                alert(err)
            })
        } else {
            alert("Please Login First")
        }
    }
    return (
        <Container>
            <Row>
                <Col>
                    <h3 className="mt-3">Shipping Detail</h3>
                    <Form>
                        <Row>
                            <Col>
                                <Form.Group>
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control type="text" value={firstName} readonly></Form.Control>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setLastName(e.target.value)}></Form.Control>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" value={email} readOnly></Form.Control>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Mobile No</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setMobNo(e.target.value)}></Form.Control>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Form.Group>
                                <Form.Label>Address Line1</Form.Label>
                                <Form.Control type="text" onChange={(e) => setAddressLine1(e.target.value)}></Form.Control>
                            </Form.Group>
                        </Row>
                        <Row>
                            <Form.Group>
                                <Form.Label>Address Line2</Form.Label>
                                <Form.Control type="text" onChange={(e) => setAddressLine2(e.target.value)}></Form.Control>
                            </Form.Group>
                        </Row>
                        <Row>
                            <Col>
                                <Form.Group>
                                    <Form.Label>City</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setCity(e.target.value)}></Form.Control>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group>
                                    <Form.Label>State</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setState(e.target.value)}></Form.Control>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Country</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setCountry(e.target.value)}></Form.Control>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Zip Code</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setZipCode(e.target.value)}></Form.Control>
                                </Form.Group>
                            </Col>
                        </Row>

                    </Form>
                </Col>
                <Col>
                    <h3 className="mt-3">Product Summay</h3>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Product Image</th>
                                <th>Product Name</th>
                                <th>Final Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                products.map((product) =>
                                    <tr>
                                        <td><img src={product.image} width="40px" height="40px"></img></td>
                                        <td>{product.bookTitle}</td>
                                        <td>{product.DiscountDetail.length > 0 ? product.DiscountDetail[0].finalPrice : product.originalPrice}</td>
                                    </tr>
                                )

                            }
                            <tr>

                                <td></td>
                                <td>Total Cost</td>
                                <td>{totalCost.toFixed(2)}</td>

                            </tr>
                        </tbody>
                    </table>
                    <div className="text-end">
                        <Button variant="success" style={{ width: '25%' }} onClick={goToBuy}>Pay Now</Button>
                    </div>

                </Col>
            </Row>
        </Container>
    )
}
export default Checkout