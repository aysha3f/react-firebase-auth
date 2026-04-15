import React from 'react';
import { Link } from 'react-router';

const Login = () => {
    return (
        <div>
            <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
         <h1 className="text-3xl font-bold"> Please Login!</h1>
      <form >
          <fieldset className="fieldset">
          {/* email field */}
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          {/* password field */}
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
      </form>
      <p>
        Already have an account? Please <Link className='text-blue-500 hover:text-blue-800' to="/register">Register</Link>
      </p>
      </div>
    </div>
        </div>
    );
};

export default Login;