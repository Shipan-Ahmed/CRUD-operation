export const getData = async () => {
    const res = await fetch("http://localhost:5500/users");
    const users = await res.json();
    return users;
}


export const getDatabyID = async ( userId ) => {
    const res = await fetch(`http://localhost:5500/users/${userId}`);
    return await res.json();
}