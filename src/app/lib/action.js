import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


export const getDelete = async (userId) => {
    'use server';
    const res = await fetch(`http://localhost:5500/users/${userId}`, { method: 'DELETE' });
    const data = await res.json();
    console.log("after delete: ", data);
    if (data.deletedCount > 0) {
        revalidatePath('/users');
   }
    return data;
}


export const createPost = async (formData) => {
    'use server';

    const newUser = Object.fromEntries(formData.entries());
    console.log("receive form data: ", newUser);

    const req = await fetch("http://localhost:5500/users", {
        method: 'POST',
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify(newUser)
    });
    const data = await req.json();
    console.log("user data in create post action js: ", data);
    if (data.insertedId) {
        revalidatePath('/users');
    }
    return data;
}


export const updatedUser = async (userId, formData) => {
    'use server';

    const updatedUser = Object.fromEntries(formData.entries());

    const res = await fetch(`http://localhost:5500/users/${userId}`, {
        method: 'PATCH',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(updatedUser)
    })
    const data = await res.json();
    console.log("After  update Data: ", data);

    if (data.modifiedCount > 0) {
        revalidatePath('/users');
        redirect('/users');
    }

}