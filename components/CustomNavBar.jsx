'use client';
import React, { useContext } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Nav, Navbar,NavLink,Button } from "react-bootstrap";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../store/slices/authSlice";


export default function CustomNavBar() {
  const {isLoggedIn} = useSelector((state) => state.auth);
  const dispatch = useDispatch()
  return (
    <Navbar expand="lg" className=" bg-dark text-light">
      <Container fluid>
        <Navbar.Brand href="#home" className="text-light">
          Cartify
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="bg-light" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto p-3">
            <NavLink
              as={Link}
              href={"/"}
              className="text-light nav-link text-light"
            >
              Home
            </NavLink>
            <Nav.Link
              as={Link}
              href={"/cart"}
              className="text-light nav-link text-light"
            >
              My Cart
            </Nav.Link>
            <Nav.Link as={Link} href="/products" className="text-light">
              Products
            </Nav.Link>
            <Nav.Link as={Link} href="/carts" className="text-light">
              Carts
            </Nav.Link>
            <Nav.Link href="#link" className="text-light">
              Users
            </Nav.Link>
          
            {!isLoggedIn && (
              <Link href={"./login"}>
                <Button> Login </Button>
              </Link>
            )}
            {!isLoggedIn && (
              <Link href={"./register"}>
                <Button> Register </Button>
              </Link>
            )}
            {isLoggedIn && (
              <Button
                variant="danger"
                onClick={() => {
                  dispatch(clearUser());
                }}
              >
                Logout
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
