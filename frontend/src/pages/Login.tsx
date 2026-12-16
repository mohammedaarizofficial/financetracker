import { useNavigate } from 'react-router-dom';
import {useContext} from 'react';
import { IndianRupee } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
interface LoginProps{
    Username:string,
    Password:string,
    setUsername:React.Dispatch<React.SetStateAction<string>>,
    setPassword:React.Dispatch<React.SetStateAction<string>>,
}

function Login({Username,Password,setUsername, setPassword}:LoginProps){
    const navigate = useNavigate();
    const auth = useContext(AuthContext);
    const API_URL = import.meta.env.VITE_API_URL;

    const handleSubmit = async(e:React.FormEvent)=>{
        e.preventDefault();
        try{
            const credentials = await fetch(`${API_URL}/users/login`,{
                method:"POST",
                headers:{
                    'Content-Type':'application/json',
                },
                body:JSON.stringify({
                    username:Username,
                    password:Password
                })
            });
            const data = await credentials.json();
            if(credentials.ok){
                localStorage.setItem('token', data.token);
                auth?.login();
                navigate('/dashboard');
            }else{
                console.log('not able to navigate');
            }
        }catch(error){
            console.log(error);
        }
    }

    return(
        <div className="flex min-h-screen items-center justify-center bg-page p-4">
            <div className="enter w-full max-w-sm">
                <div className="mb-8 flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
                        <IndianRupee size={16} strokeWidth={1.75} />
                    </span>
                    <span className="text-base font-medium">Finance Tracker</span>
                </div>

                <h1 className="text-[28px] font-medium leading-8">Sign in</h1>
                <p className="mt-2 text-sm leading-5 text-fg-2">See what came in, what went out and what's left</p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                    <div>
                        <label htmlFor="username" className="field-label">Username</label>
                        <input
                            type="text"
                            id="username"
                            className="input"
                            value={Username}
                            onChange={(e)=>setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="field-label">Password</label>
                        <input
                            type="password"
                            id="password"
                            className="input"
                            value={Password}
                            onChange={(e)=>setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary !h-10 w-full">
                        Sign in
                    </button>
                </form>

                <div className="panel mt-6 p-4">
                    <p className="text-xs leading-4 text-fg-3">Demo account</p>
                    <dl className="mt-3 space-y-1 text-[13px] leading-5">
                        <div className="flex justify-between border-b border-line pb-2">
                            <dt className="text-fg-2">Username</dt>
                            <dd className="font-mono text-fg">user</dd>
                        </div>
                        <div className="flex justify-between pt-1">
                            <dt className="text-fg-2">Password</dt>
                            <dd className="font-mono text-fg">user123</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    )
}

export default Login;