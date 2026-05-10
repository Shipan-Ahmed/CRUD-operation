import { updatedUser } from '@/app/lib/action';
import { getDatabyID } from '@/app/lib/data';
import { Button, Card, Input, Label, TextField } from '@heroui/react';
import React from 'react';

const UserEdit = async ({ params }) => {
    const { userId } = await params;
    console.log("edit : ", userId);
    const user = await getDatabyID(userId)
    const finalUpdated = async (formData) => {
        'use server';
         return updatedUser(userId, formData);
    }
    return (
        <div>
            <h2>User {user?.name} </h2>
            <p>email : {user?.email} </p>
            <Card className='w-1/2 mx-auto'>
                <form action={finalUpdated} className="flex flex-col gap-4">
                    <TextField className="w-full" name="name" defaultValue={user?.name} type="text">
                        <Label>Name</Label>
                        <Input placeholder="Enter your name" />
                    </TextField>
                    <TextField className="w-full" name="email" defaultValue={user?.email} type="email">
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                    </TextField>
                    <TextField className="w-full" name="role" defaultValue={user?.role} type="tel">
                        <Label>Role</Label>
                        <Input placeholder="Enter your role" />
                    </TextField>
                   
                       <div className='flex gap-4'>
                        <Button slot="close" variant="secondary">
                            Cancel
                        </Button>
                        <Button type='submit' slot="close">Update User</Button>
                       </div>
                   
                </form>
            </Card>
        </div>
    );
};

export default UserEdit;