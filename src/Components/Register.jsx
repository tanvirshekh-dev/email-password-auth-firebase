import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../Firebase/firebase.init";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
      const terms = event.target.term.checked;
      const name = event.target.name.value;
      const photo = event.target.photo.value;
    console.log("register submit", email, password, terms, name, photo);
    event.target.reset;

    const numberPattern = /^.{6,}$/;
    const letterCasePattern = /^(?=.*[a-z])(?=.*[A-Z]).{1,}$/;
    const specialCharacter =
      /^(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?]).{6,}$/;

    if (!numberPattern.test(password)) {
      setError("Password must be 6 character or longer");
      return;
    } else if (!letterCasePattern.test(password)) {
      setError("Password must be one uppercase and one lowercase letter");
      return;
    } else if (!specialCharacter.test(password)) {
      setError("Password must be minimum six character and spacial character");
      return;
    }

    //   reset status: error or success
    setError("");
    setSuccess(false);

    if (!terms) {
      setError("Please accept our terms and conditions");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        setSuccess(true);
        event.target.reset();
        //   set user verification
        sendEmailVerification(result.user).then(() => {
          alert(
            "Please login to your email and verification your email address"
          );
        });
      })
      .catch((error) => {
        console.log("error happened", error.message);
        setError(error.message);
      });
  };

  const handleToggleShowPassword = (event) => {
    event.preventDefault();
    setShowPassword(!showPassword);
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
          <p className="py-6">
            Provide a valid email and password after that you will logged in the
            web application.
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <fieldset className="fieldset">
                {/* name */}
                <label className="label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input"
                  placeholder="Your Name"
                />
                {/* photo url */}
                <label className="label">Photo URL</label>
                <input
                  type="text"
                  name="photo"
                  className="input"
                  placeholder="Your Photo URL"
                />
                {/* email */}
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                {/* password */}
                <div className="relative">
                  <label className="label">Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="input"
                    placeholder="Password"
                  />
                  <button
                    onClick={handleToggleShowPassword}
                    className="absolute top-6 z-10 right-6 btn btn-xs"
                  >
                    {showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
                  </button>
                </div>
                <label className="label">
                  <input type="checkbox" name="term" className="checkbox" />
                  Allow our terms and conditions
                </label>
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              {success && (
                <p className="text-green-500 text-center text-base font-bold">
                  Account create successfully
                </p>
              )}
              {error && (
                <p className="text-red-500 text-center text-base font-bold">
                  {error}
                </p>
              )}
            </form>
            <p>
              Already have an account? please{" "}
              <Link to={"/login"} className="text-blue-400 underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
