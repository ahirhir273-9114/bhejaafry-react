import './Login.css';
import { FaGoogle, FaApple } from "react-icons/fa";
import Nav from './Nav';
function Login(){
    return(
        <div className='login'>
            <div className='log'>
                <Nav/>
                <div className='up'>
                    <div className='text'>
                        <h1>Welcome Back</h1>
                        <form>
                            <input type='email' placeholder='Email' />
                            <input type='password' placeholder='Password' />
                            <button type='Submit'>Login</button>
                        </form>
                        <div className='or'>
                            <p>-or-</p>
                        </div>
                        <div className='ga'>
                            <h4><FaGoogle /> Google</h4>
                            <h4><FaApple /> Apple</h4>
                        </div>
                        <div className='log'>
                            <p>Don't have an Account?<a href='/Sign'>Sign In</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;