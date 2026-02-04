"use client";
import React, { useEffect, useState } from "react";
import { Card, Button, Row, Col, Container, Form, CardImg } from "react-bootstrap";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../store/slices/cartSlice";
import Link from "next/link";

export default function LastestProducts() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchData() {
      const url = searchTerm
        ? `https://dummyjson.com/products/search?q=${searchTerm}`
        : "https://dummyjson.com/products";

      const response = await axios.get(url);
      setProducts(response.data.products);
    }

    fetchData();
  }, [searchTerm]);

  return (
    <Container>
      <Row className="g-3">
        <Form className="mb-3">
          <Form.Group>
            <Form.Label>Search</Form.Label>
            <Form.Control
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Form.Group>
        </Form>

        {products.map((product) => (
          <Col sm={12} md={6} lg={4} xl={3} key={product.id}>
            <Card style={{ width: "18rem" }}>
              <Link href={`/products/${product.id}`}>
                <CardImg variant="top" src={product.thumbnail} />
              </Link>
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>{product.description}</Card.Text>
                <Button
                  variant="primary"
                  className="w-100"
                  onClick={() => dispatch(addItemToCart(product))}
                >
                  Add To Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
