"use client";
import React, { use, useRef } from "react";

import { Button, Form } from "react-bootstrap";

import toast from "react-hot-toast";

import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setUser } from "../../../store/slices/authSlice";

export default function page() {
  // Ref's
  const usernameRef = useRef();
  const passRef = useRef();

  // Navigator
  const router = useRouter()

  // Dispatch
  const dispatch = useDispatch();

  // Handler
  async function handleSignIn(ev) {
    ev.preventDefault();

    try {
      // Prepare Data
      const data = {
        username: usernameRef.current.value,
        password: passRef.current.value,
      };

      // Hit Endpoint
      const response = await axios.post(
        "https://dummyjson.com/auth/login",
        data
      );

      // Store User Data - Global: UserSlice
      const payload = response.data;
      dispatch(setUser(payload)); // Call Action

      // Store Access Token - LocalStorage
      localStorage.setItem("accessToken", payload.accessToken);

      // Redirect to Home
      router.push("/")

      // Success
      toast.success("Welcome to Our E-Commerce", {
        icon: "🎉",
      });
    } catch (error) {
      console.log(error.message);
      
    }
  }

  return (
    <div>
      <h3 className="mb-4">Sign In Form</h3>

      <Form onSubmit={handleSignIn}>
        {/* Username */}
        <Form.Group className="mb-3">
          <Form.Label htmlFor="username">Username</Form.Label>
          <Form.Control
            type="text"
            id="username"
            name="username"
            placeholder="JohnSmith"
            required
            ref={usernameRef}
          />
        </Form.Group>

        {/* Password */}
        <Form.Group className="mb-3">
          <Form.Label htmlFor="password">Password</Form.Label>
          <Form.Control
            type="password"
            id="password"
            name="password"
            placeholder="Strong Password"
            required
            ref={passRef}
          />
        </Form.Group>

        {/* Submit */}
        <Button type="submit" className="w-25">
          Sign In
        </Button>
      </Form>
    </div>
  );
};
