import { getDatabyID} from '@/app/lib/data';
import React from 'react';

const UserDetails = async ({params}) => {
    const { userId } = await params;
    console.log("Dynamic id: ", userId);
    const user = await getDatabyID(userId);
    console.log("user data receive: ", user);
    return (
        <div>
            <h2> user name:  {user.name}</h2>
            <p>user email: {user.email}</p>
            <p>user role: {user.role}</p>
        </div>
    );
};

export default UserDetails;