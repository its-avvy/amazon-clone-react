import amazon_logo from "../../assets/images/amazon_logo.png";

function SignIn() {
  return (
    <div className="signin-page">
      {/* Logo */}
      <div className="signin-logo">
        <img src={amazon_logo} alt="Amazon" />
      </div>

      {/* Signin Box */}
      <div className="signin-box">
        <h1>Sign in or create account</h1>

        <label>Enter mobile number or email</label>
        <input type="text" />

        <button className="signin-continue">Continue</button>

        <p className="signin-terms">
          By continuing, you agree to Amazon's
          <span> Conditions of Use and </span>
          
          <span> Privacy Notice</span>.
        </p>
      </div>

      {/* Footer */}
   <footer className="signin-footer">
        <a href="#">Conditions of Use</a>
        <a href="#">Privacy Notice</a>
        <a href="#">Help</a>

        <p>© 1996-2026, Amazon.com, Inc. or its affiliates</p>
      </footer>
    </div>


  );
}

export default SignIn;
