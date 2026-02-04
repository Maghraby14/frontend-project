"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Card, Row, Col, Badge, ListGroup } from "react-bootstrap";
import Link from "next/link";
export default function CartsPage() {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCarts() {
      try {
        const res = await axios.get("https://dummyjson.com/carts");
        setCarts(res.data.carts);
      } catch (err) {
        console.error("Failed to load carts", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCarts();
  }, []);

  if (loading) return <p className="text-center mt-5">Loading carts...</p>;

  return (
    <Container className="py-4">
      <h2 className="mb-4">All Carts</h2>

      <Row className="g-4">
        {carts.map((cart) => (
          <Col md={6} lg={4} key={cart.id}>
            <Link href={`/carts/${cart.id}`}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>
                    Cart #{cart.id}{" "}
                    <Badge bg="secondary">User {cart.userId}</Badge>
                  </Card.Title>

                  <ListGroup variant="flush" className="my-3">
                    {cart.products.map((p) => (
                      <ListGroup.Item
                        key={p.id}
                        className="d-flex align-items-center gap-2"
                      >
                        <img
                          src={p.thumbnail}
                          alt={p.title}
                          width={50}
                          height={50}
                          style={{ objectFit: "cover", borderRadius: 6 }}
                        />
                        <div className="flex-grow-1">
                          <strong>{p.title}</strong>
                          <div className="text-muted small">
                            Qty: {p.quantity} × ${p.price}
                          </div>
                        </div>
                        <span className="fw-bold">
                          ${p.discountedTotal.toFixed(2)}
                        </span>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>

                  <div className="d-flex justify-content-between">
                    <span>Total Items: {cart.totalQuantity}</span>
                    <strong>Total: ${cart.discountedTotal.toFixed(2)}</strong>
                  </div>
                </Card.Body>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
