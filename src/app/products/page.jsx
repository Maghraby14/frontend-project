import React from 'react'
import { Container } from 'react-bootstrap'
import Products from '../../../components/Products'

export default function page() {
  return (
    <Container className="d-flex align-items-center justify-content-center">
        <Products/>
      </Container>
  )
}
