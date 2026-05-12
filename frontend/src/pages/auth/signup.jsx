import AuthLayout from "../../components/layouts/AuthLayout";
import Input from '../../components/Inputs/input';
import { Link,useNavigate } from 'react-router-dom';
import { validateEmail } from '../../utils/helper';
import { useContext, useState,} from "react";
import Profilephoto from "../../components/Inputs/profilephoto";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPaths";
import UserProvider, { UserContext } from "../../context/userContext";
import uploadImage from "../../utils/uploadImage";

const Signup = () => {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [profile,setProfile] = useState(null);
    const [error,setError] = useState("");
    const [name,setName] = useState("");
    const {updateUser} = useContext(UserContext);
   // const [image,setImage] = useState();
   const navigate = useNavigate();
    const handleSignup =async(e)=>{
        e.preventDefault();
        let profileImageUrl = "";
        if(!name){
            setError("please enter your name");
            return ;
        }
        if(!validateEmail(email)){
            setError("Please enter a valid email address");
            return;
        }
        if(!password){
            setError("please enter the password");
            return;
        }
        setError("");

        // signup api call
        try{

            // upload img if present
            if(profile){
                const imgUpload = await uploadImage(profile);
                profileImageUrl = imgUpload.imageUrl || "";
            }
            const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
                name,
                email,
                password,
                profile:profileImageUrl,
            });
            const {token,user} = response.data;
            if(token){
                localStorage.setItem("token",token);
                updateUser(user);
                navigate("/dashboard");
            }
        }
        catch(err){
            if(err.response&&err.response.data.message){
                setError(err.response.data.message);
            }
            else{
                setError("Something went wrong. Please try again.");
            }
        }
    };

    return(
        <AuthLayout>
            <div className=' lg:w-[70%] h-full md:h-full flex flex-col justify-center'>
                <h3 className='text-xl font-semibold text-black'>Create Acoount</h3>
                <p className='text-xs text-slate-700 mt-[5px] mb-6'>Join us Today by entering your details below</p>
                
                <form onSubmit={handleSignup}>
                    <Profilephoto image = {profile} setImage={setProfile} ></Profilephoto>
                    <Input
                        value={name}
                        onchange={({ target }) => setName(target.value)}
                        label="Username"
                        placeholder="JhonB"
                        type="text"
                    />
                    <Input
                        value={email}
                        onchange={({ target }) => setEmail(target.value)}
                        label="Email Address"
                        placeholder="sachi@gmail.com"
                        type="text"
                    />
                    <Input
                        value={password}
                        onchange={({ target }) => setPassword(target.value)}
                        label="Password"
                        placeholder="Min 8 characters"
                        type="password"
                    />
                    {error && <p className='text-red-500 text-xs pb-2.5' >{error}</p>}
                    <button type='submit' className='btn-primary'>
                        SIGNUP
                    </button>
                    <p className='text-xs'>If already have an account?{"  "}
                        <Link className='text-primary' to='/login'>Login</Link>
                    </p>
                </form>
            </div>
        </AuthLayout>
    );
};
export default Signup;