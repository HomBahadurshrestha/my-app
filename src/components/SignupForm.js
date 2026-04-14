import React from "react";
import "./SignupForm.css"; // optional styling file
function SignupForm() {
  return (
    <div className="signup-container">
      <h2>Create Account</h2>
      <p>Sign up to start ordering delicious food</p>
      <form>
        <label>Full Name *</label>
        <input type="text" placeholder="Enter Your Name" required />

        <label>Email Address *</label>
        <input type="email" placeholder="Enter Your Email" required />

        <label>Phone Number *</label>
        <input type="tel" placeholder="Enter Your Phone Number" required />

        <label>Password *</label>
        <input type="password" placeholder="Create Your Password" required />

        <label>Confirm Password *</label>
        <input type="password" placeholder="Confirm Your Password" required />

        <button type="submit" className="btn-primary">Sign In</button>
      </form>

      <p>Already have an account? <a href="/login">Login</a></p>

      <p>Or Login Using</p>
      <div className="social-buttons">
        <button className="btn-facebook">Facebook</button>
        <button className="btn-google">Google</button>
      </div>
    </div>
  );
}

export default SignupForm;
