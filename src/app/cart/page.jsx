"use client"
import { useRouter } from "next/navigation";
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Row,Col, Card,CardImg,CardBody,CardTitle,CardText,Button, Modal } from 'react-bootstrap'
import { clearCart, decreaseQty, increaseQty, removeItemFromCart } from '../../../store/slices/cartSlice'
import axios from "axios";
import toast from "react-hot-toast";

export default function page() {
  const products = useSelector(state => state.cart.items)
  const total = useSelector((state) => state.cart.totalAmount);
  const LoggedIn = useSelector(state => state.auth.isLoggedIn)
  const user = useSelector(state => state.auth.user)
   const [show, setShow] = useState(false);
const router = useRouter();
   const handleClose = () => setShow(false);
   
  const dispatch =useDispatch();
  async function addCart() {
    if(!LoggedIn){
       setShow(true)
    }
    else{
const newProducts = products.map((product) => ({
  id: product.id,
  quantity: product.quantity,
}));
const response = await axios.post("https://dummyjson.com/carts/add",{
  userId:user.id,
  products:newProducts
});
toast.success("Cart added Succesfully")
dispatch(clearCart())
console.log( response.data)
    }

  }
    return (
      <Row className="g-3 p-5">
        
        <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>Action Can't be taken</Modal.Title>
          </Modal.Header>
          <Modal.Body>You Are Not Logged In</Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" onClick={()=>{router.push('login')}}>
              Login
            </Button>
          </Modal.Footer>
        </Modal>
        {products.length === 0 && <h1>No Products in Cart</h1>}
        {products.map((product) => (
          <Col
            sm={12}
            md={6}
            lg={4}
            xl={3}
            key={product.id}
            className="d-flex flex-column align-items-center justify-content-center"
          >
            <Card style={{ width: "18rem" }}>
              <CardImg variant="top" src={product.thumbnail} />
              <CardBody>
                <CardTitle>{product.title}</CardTitle>
                <Row className="d-flex align-items-center justify-content-center">
                  <Col>
                    <Button
                      variant="success"
                      onClick={() => {
                        dispatch(increaseQty(product.id));
                      }}
                    >
                      +
                    </Button>
                  </Col>
                  <Col>
                    <CardText>Quantity : {product.quantity}</CardText>
                  </Col>
                  <Col>
                    <Button
                      variant="danger"
                      onClick={() => {
                        dispatch(decreaseQty(product.id));
                      }}
                    >
                      -
                    </Button>
                  </Col>
                </Row>
                <Button
                  variant="danger"
                  className="w-100"
                  onClick={() => {
                    dispatch(removeItemFromCart(product.id));
                  }}
                >
                  Remove from Cart
                </Button>
              </CardBody>
            </Card>
          </Col>
        ))}
        {products.length > 0 && <h1>Total :- {total.toFixed(2)}</h1>}
        {products.length > 0 && (
          <Button
            variant="danger"
            onClick={() => {
              dispatch(clearCart());
            }}
          >
            {" "}
            Clear Cart
          </Button>
        )}
        {products.length > 0 && (
          <Button variant="primary" onClick={addCart}>
            {" "}
            Add Cart
          </Button>
        )}
      </Row>
    );
}
