"use client";

import UserCard from "@/components/users/UserCard";
import { fetchUsers } from "@/lib/api/users";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { User } from "../types/user";

export default  function DashboardPage(){
   const {data:session,status} = useSession();
    const router = useRouter();
   const [user,setUser] = useState<User[]>([]);
   const [loading,setLoading] = useState(true);

    useEffect(()=>{
        if(status === "unauthenticated"){
            router.push("/")
        }


    },[status,router]);

    useEffect(()=>{
        async function loadUsers() {
            try {
                const data = await fetchUsers();
                setUser(data);

                
            } catch (error) {
                 console.error(
            error instanceof Error 
            ? error.message
            : "Unexpected error while fetching users"
        )
            }finally{

                setLoading(false);
            }
        }

        loadUsers()
    },[]);

    if(status === "loading" || loading){
        return <p className="text-center mt-10">Loading....</p>
    }

    if(!session) return null;

    return(
        <div className="min-h-screen p-10 ">
            <div >
                <h1 className="font-bold mb-8 text-center">
                    Dashoard
                </h1>
                <div className="grid grid-6  sm:grid-cols-2 lg:grid-cols-3">
                    {user.map((p)=>(
                        <UserCard  key={p.id} user={p}/>
                    ))}
                </div>
                <button className="px-4 py-2 bg-red-500 text-white rounded" onClick={()=>signOut({callbackUrl:"/"})}>Logout</button>
            </div>
        </div>
    )

}
