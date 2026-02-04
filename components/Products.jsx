"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Dropdown, ButtonGroup, CardFooter, Badge } from "react-bootstrap";

import {
  Row,
  Col,
  Card,
  CardImg,
  CardBody,
  CardTitle,
  CardText,
  Button,
  Pagination,
} from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../store/slices/cartSlice";
import Link from "next/link";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const Limit = 12;
  const [skip, setSkip] = useState(0);
  const [pages, setPages] = useState(0);
  const [curretPage, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("");

  function calcSkip(page) {
    setSkip((page - 1) * Limit);
    setPage(page);
  }

  // 🔹 Fetch categories
  useEffect(() => {
    async function getCategories() {
      const res = await axios.get("https://dummyjson.com/products/categories");
      setCategories(res.data);
    }
    getCategories();
  }, []);

  // 🔹 Fetch products
  useEffect(() => {
    async function getProducts() {
      const url = selectedCategory
        ? `https://dummyjson.com/products/category/${selectedCategory}?limit=${Limit}&skip=${skip}`
        : `https://dummyjson.com/products?limit=${Limit}&skip=${skip}`;

      const response = await axios.get(url);

      let { products, total } = response.data;

      if (sortBy === "price-asc") {
        products = [...products].sort((a, b) => a.price - b.price);
      }
      if (sortBy === "price-desc") {
        products = [...products].sort((a, b) => b.price - a.price);
      }
      if (sortBy === "rating-desc") {
        products = [...products].sort((a, b) => b.rating - a.rating);
      }
      if (sortBy === "title-asc") {
        products = [...products].sort((a, b) => a.title.localeCompare(b.title));
      }

      setProducts(products);
      setPages(Math.ceil(total / Limit));
    }

    getProducts();
  }, [skip, sortBy, selectedCategory]);

  const dispatch = useDispatch();

  return (
    <Row>
      {/* 🔹 Filters */}
      <div className="d-flex justify-content-between mb-3 flex-wrap gap-2">
        {/* Sort */}
        <Dropdown as={ButtonGroup}>
          <Button variant="outline-secondary">
            Sort By: {sortBy || "Default"}
          </Button>

          <Dropdown.Toggle split variant="outline-secondary" />

          <Dropdown.Menu>
            <Dropdown.Item onClick={() => setSortBy("")}>Default</Dropdown.Item>
            <Dropdown.Item onClick={() => setSortBy("price-asc")}>
              Price: Low to High
            </Dropdown.Item>
            <Dropdown.Item onClick={() => setSortBy("price-desc")}>
              Price: High to Low
            </Dropdown.Item>
            <Dropdown.Item onClick={() => setSortBy("rating-desc")}>
              Rating: High to Low
            </Dropdown.Item>
            <Dropdown.Item onClick={() => setSortBy("title-asc")}>
              Title: A → Z
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

        {/* Category */}
        <Dropdown as={ButtonGroup}>
          <Button variant="outline-primary">
            Category: {selectedCategory || "All"}
          </Button>

          <Dropdown.Toggle split variant="outline-primary" />

          <Dropdown.Menu style={{ maxHeight: "300px", overflowY: "auto" }}>
            <Dropdown.Item
              onClick={() => {
                setSelectedCategory("");
                calcSkip(1);
              }}
            >
              All Categories
            </Dropdown.Item>

            {categories.map((cat, i) => (
              <Dropdown.Item
                key={cat.slug} // better than index
                onClick={() => {
                  setSelectedCategory(cat.slug); // store slug for API
                  calcSkip(1); // reset pagination
                }}
              >
                {cat.name} {/* ✅ Render name, not object */}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown>
      </div>

      {/* 🔹 Products */}
      <Row className="g-3">
        {products.map((product) => (
          <Col
            sm={12}
            md={6}
            lg={4}
            xl={3}
            key={product.id}
            className="d-flex justify-content-center"
          >
            <Card style={{ width: "18rem" }}>
              <Link href={`/products/${product.id}`}>
                <CardImg variant="top" src={product.thumbnail} />
              </Link>

              <CardBody>
                <CardTitle>{product.title}</CardTitle>
                <CardText>{product.description}</CardText>

                <CardFooter className="d-flex justify-content-between">
                  <span>{product.price}$</span>
                  <Badge bg="primary">⭐ {product.rating}</Badge>
                </CardFooter>

                <Button
                  className="w-100 mt-2"
                  onClick={() => dispatch(addItemToCart(product))}
                >
                  Add To Cart
                </Button>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 🔹 Pagination */}
      <Pagination className="my-3 justify-content-center flex-wrap">
        {curretPage !== 1 && <Pagination.First onClick={() => calcSkip(1)} />}

        <Pagination.Prev
          onClick={() => calcSkip(curretPage - 1)}
          disabled={curretPage === 1}
        />

        {Array.from({ length: pages }, (_, i) => (
          <Pagination.Item
            key={i}
            active={curretPage === i + 1}
            onClick={() => calcSkip(i + 1)}
          >
            {i + 1}
          </Pagination.Item>
        ))}

        <Pagination.Next
          onClick={() => calcSkip(curretPage + 1)}
          disabled={curretPage === pages}
        />

        {curretPage !== pages && (
          <Pagination.Last onClick={() => calcSkip(pages)} />
        )}
      </Pagination>
    </Row>
  );
}
