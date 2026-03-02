import { User } from "@/app/types/user";

export async function fetchUsers(): Promise<User[]> {
    try {
        
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
            cache: "no-store"
        });
        if (!res.ok) {
            throw new Error("Failed to fetch users");
        }

        return await res.json()

    } catch (error) {
        throw new Error(
            error instanceof Error 
            ? error.message
            : "Unexpected error while fetching users"
        )
    }

}