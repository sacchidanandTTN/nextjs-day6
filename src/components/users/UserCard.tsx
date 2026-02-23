import { User } from "@/app/types/user";

interface Props{
    user:User
}

export default function UserCard({user}:Props){
    return (
        <div className="border rounded m-4 text-center">
            <h3>Name : {user.name}</h3>
            <p>Username : @{user.username}</p>

            <div>
                <p><strong>Email : </strong>{user.email}</p>
                 <p><strong>Phone : </strong>{user.phone}</p>
                 <p><strong>Website : </strong>{user.website}</p>
                 <p><strong>Company : </strong>{user.company.name}</p>

                <p></p>
            </div>
        </div>
    )
}