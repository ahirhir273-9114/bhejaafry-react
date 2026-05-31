import './Signin.css';
import { FaGoogle, FaApple } from "react-icons/fa";
import Nav from './Nav';
function Signin(){
    return(
        <div className='Signin'>
            <div className='si'>
                <Nav/>
                <div className='up'>
                    <div className='text'>
                        <h1>Create Account</h1>
                        <form>
                            <input type='text' placeholder='Full Name' />
                            <input type='email' placeholder='Email' />
                            <input type='password' placeholder='Password' />
                            <button type='Submit'>Signin</button>
                        </form>
                        <div className='or'>
                            <p>-or-</p>
                        </div>
                        <div className='ga'>
                            <h4><FaGoogle /> Google</h4>
                            <h4><FaApple /> Apple</h4>
                        </div>
                        <div className='log'>
                            <p>Already Have And Account?<a href='/Login'>Login</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Signin;