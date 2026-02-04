
import "bootstrap/dist/css/bootstrap.min.css";

import {
  Carousel,
  Card,
  Button,
  Row,
  Col,
  Container,
  CarouselItem,
  CarouselCaption,
} from "react-bootstrap";
import Products from "../../components/Products";
import LastestProducts from "../../components/LastestProducts";


export default  function HomeScreen() {
  

  return (
    <div>
      <Carousel fade>
        
        <CarouselItem>
          <img
            src="https://images.unsplash.com/photo-1713947506242-8fcae733d158?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="w-100 d-block"
            height={500}
          />
          <CarouselCaption>
            <h3>First slide label</h3>
            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
          </CarouselCaption>
        </CarouselItem>
        <CarouselItem>
          <img
            src="https://images.unsplash.com/photo-1556740714-a8395b3bf30f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="w-100 d-block"
            height={500}
          />
          <CarouselCaption>
            <h3>Second slide label</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </CarouselCaption>
        </CarouselItem>
        <CarouselItem>
          <img
            src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="w-100 d-block"
            height={500}
          />
          <CarouselCaption>
            <h3>Third slide label</h3>
            <p>
              Praesent commodo cursus magna, vel scelerisque nisl consectetur.
            </p>
          </CarouselCaption>
        </CarouselItem>
      </Carousel>
      <h3 className="p-3"> Latest Products</h3>
      <Container className="d-flex align-items-center justify-content-center">
        <LastestProducts/>
      </Container>
    </div>
  );
}
