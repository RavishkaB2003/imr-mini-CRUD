export async function fetchMockData(entity){
    const response = await fetch(`mock/APITEMPLATE.json`);
    const data = await response.json();
    return data[entity];
}

export async function fetchUserById(userid){
    const apidata = await fetchMockData('users');
    const alluserdata = apidata.getAllUsers.response.data;

    const user = alluserdata.find(u => u.user_id === userid);
    return user || null;
    

}