import React from "react";
import { useState } from "react";

const FormValidationExample = () => {
  const [formData, setFormData] = useState({
    Username: "",
    Email: "",
    Password: "",
    ConfirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = {};
    if (!formData.Username.trim()) {
      validationErrors.Username = "Username is Required..";
    }

    if (!formData.Email.trim()) {
      validationErrors.Email = "Email is Required..";
    } else if (!/\S+@\S+\.\S+/.test(formData.Email)) {
      validationErrors.Email = "Email is not Valid..";
    }

    if (!formData.Password.trim()) {
      validationErrors.Password = "Password is Required..";
    } else if (
      (formData.Password.length < 6) |
      (formData.Password.length > 16)
    ) {
      validationErrors.Password =
        "Password length mustbe between 6 and 16 characters..";
    }

    if (!formData.ConfirmPassword.trim()) {
      validationErrors.Password = "Confirm Password is Required..";
    } else if (formData.Password !== formData.ConfirmPassword) {
      validationErrors.ConfirmPassword =
        "Password and Confirm Password donot match..";
    }
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Form Submitted SuccessFully!!!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="container">
        <div className="c1">
          <label for="name">
            <span>*</span>Username:
          </label>
          <input
            type="text"
            id="name"
            name="Username"
            placeholder="Enter Username.."
            autoComplete="off"
            onChange={handleChange}
          />
          {errors.Username && <span>{errors.Username}</span>}
        </div>
        <div className="c1">
          <label for="email-address">
            <span>*</span>Email:
          </label>
          <input
            type="email"
            id="email-address"
            name="Email"
            placeholder="Enter Email.."
            autoComplete="off"
            onChange={handleChange}
          />
          {errors.Email && <span>{errors.Email}</span>}
        </div>
        <div className="c1">
          <label for="passwd">
            <span>*</span>Password:
          </label>
          <input
            type="password"
            id="passwd"
            name="Password"
            placeholder="Enter Password.."
            autoComplete="off"
            onChange={handleChange}
          />
          {errors.Password && <span>{errors.Password}</span>}
        </div>
        <div className="c1">
          <label for="confirm-passwd">
            <span>*</span>Confirm Password:
          </label>
          <input
            type="password"
            id="confirm-passwd"
            name="ConfirmPassword"
            placeholder="Enter Confirm Password.."
            autoComplete="off"
            onChange={handleChange}
          />
          {errors.ConfirmPassword && <span>{errors.ConfirmPassword}</span>}
        </div>

        <button type="submit">Submit</button>
      </div>
    </form>
  );
};

export default FormValidationExample;
