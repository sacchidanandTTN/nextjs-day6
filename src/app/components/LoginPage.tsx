"use client"
import { signIn, useSession } from "next-auth/react"
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react"

export default function LoginPage(){
const {data:session,status} = useSession();
const router = useRouter();
const [second,setSecond] = useState(5)

    useEffect(()=>{
        if(status !== "authenticated") return;

        if(second === 0){
            router.push("/dashboard");
            return;
        }
        const timer = setTimeout(()=>{
            setSecond((prev)=>prev - 1);
        },1000)

        return ()=>clearTimeout(timer);

    },[second,status,router]);



    const handleLogin = async ()=>{
        await signIn("google",{callbackUrl:"/"})


    }

    if(status === "loading"){
        return (
            <div className="flex item-center justify-center min-h-screen">
                <p>Loading......</p>
            </div>
        )
    }


    return(
        
        <div >
            <div>
                <div>
                    <h2  className="font-bold mb-8">Sign-in with google </h2>
                    {status === "authenticated" ?(

                        <p >Already logged in , Redirecting you in {second}.........</p>
                    ):(
                        <button className="bg-green-800 px-4 py-2 rounded" onClick={handleLogin}>Signin</button>
               
                    )}
                   
                    </div>
            </div>
        </div>
        
    )
}