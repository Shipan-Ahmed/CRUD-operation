import AddUsersModal from "../Components/AddUsersModal";
import UsersTable from "../Components/UsersTable";
import { createPost, getDelete } from "../lib/action";
import { getData } from "../lib/data";


const userpages = async () => {
    const users = await getData();
    console.log("user Data: ", users);
    return (
        <div>
            <div className="flex justify-between items-center">
                <h2>this is user! : {users.length} </h2>
                <AddUsersModal createUserAction={createPost}></AddUsersModal>
            </div>
            <UsersTable users={users} deleteUserAction={getDelete} ></UsersTable>
        </div>
    );
};

export default userpages;