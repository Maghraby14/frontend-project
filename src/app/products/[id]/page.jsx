import Image from "next/image";
import { Card, Container, Row, Col, Badge, Button, CardBody, CardText } from "react-bootstrap";

export default async function Page({ params }) {
  const { id } = await params;

  const response = await fetch(`https://dummyjson.com/products/${id}`, {
    method:"GET"
  });

  if (!response.ok) {
    throw new Error("Invalid product ID");
  }

  const product = await response.json();

  return (
    <Container className="py-5">
      <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
        <Row className="g-0 align-items-center">
          {/* Image */}
          <Col md={6} className="text-center p-4 bg-light">
            <Image
              src={product.thumbnail}
              alt={product.title}
              width={350}
              height={350}
              className="img-fluid rounded-3"
              priority
            />
          </Col>

          {/* Details */}
          <Col md={6} className="p-4">
            <CardBody>
              <h2 className="fw-bold mb-2">{product.title}</h2>

              <Badge bg="secondary" className="mb-3">
                {product.brand}
              </Badge>

              <CardText className="text-muted mt-3">
                {product.description}
              </CardText>

              <div className="d-flex align-items-center gap-3 my-4">
                <h3 className="text-primary fw-bold mb-0">${product.price}</h3>

                <Badge bg="primary" text="white" pill>
                  ⭐ {product.rating}
                </Badge>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-100 rounded-pill"
              >
                Add to Cart
              </Button>
            </CardBody>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}
