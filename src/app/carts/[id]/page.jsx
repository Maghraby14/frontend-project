import { Container, Card, Row, Col, Badge, ListGroup, CardBody, CardTitle, ListGroupItem } from "react-bootstrap";

export default async function CartDetailsPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/carts/${id}`, {
    cache: "no-store", // always fresh
  });

  if (!res.ok) {
    return (
      <Container className="py-5 text-center">
        <h2>Cart not found</h2>
      </Container>
    );
  }

  const cart = await res.json();

  return (
    <Container className="py-4">
      <h2 className="mb-4">
        Cart #{cart.id} <Badge bg="secondary">User {cart.userId}</Badge>
      </h2>

      <Row className="g-4">
        <Col md={8}>
          <Card className="shadow-sm">
            <CardBody>
              <CardTitle>Products</CardTitle>

              <ListGroup variant="flush" className="mt-3">
                {cart.products.map((p) => (
                  <ListGroupItem
                    key={p.id}
                    className="d-flex align-items-center gap-3"
                  >
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      width={60}
                      height={60}
                      style={{ objectFit: "cover", borderRadius: 8 }}
                    />
                    <div className="flex-grow-1">
                      <h6 className="mb-1">{p.title}</h6>
                      <small className="text-muted">
                        {p.quantity} × ${p.price}
                      </small>
                    </div>
                    <strong>${p.discountedTotal.toFixed(2)}</strong>
                  </ListGroupItem>
                ))}
              </ListGroup>
            </CardBody>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow-sm">
            <CardBody>
              <CardTitle>Summary</CardTitle>

              <div className="d-flex justify-content-between mt-3">
                <span>Total Products</span>
                <strong>{cart.totalProducts}</strong>
              </div>

              <div className="d-flex justify-content-between mt-2">
                <span>Total Quantity</span>
                <strong>{cart.totalQuantity}</strong>
              </div>

              <hr />

              <div className="d-flex justify-content-between">
                <span>Subtotal</span>
                <strong>${cart.total.toFixed(2)}</strong>
              </div>

              <div className="d-flex justify-content-between text-success">
                <span>Discounted</span>
                <strong>${cart.discountedTotal.toFixed(2)}</strong>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
