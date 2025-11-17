import {fetchMockData, fetchUserById} from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
    const apidata = await fetchMockData('users');
    const userTable = document.getElementById('user-table');
    const users = apidata.getAllUsers.response.data;

    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
        <td>${user.user_id}</td>
        <td>${user.username}</td>
        <td>${user.full_name}</td>
        <td>${user.role_id}</td>`;

        userTable.appendChild(row);
        
    });

    const useridinput = document.getElementById('search-input');
    const searchbutton = document.getElementById('search-button');
    const detailid= document.getElementById('id');
    const detailusername = document.getElementById('username');
    const detailfullname = document.getElementById('full_name');

    const updatedetailsfunction = (user) => {
        if(user){
            detailid.textContent = `ID: ${user.user_id}`;
            detailusername.textContent = `Username: ${user.username}`;
            detailfullname.textContent = `Full Name: ${user.full_name}`;
        } else {
            detailid.textContent = `ID: Not Found`;
            detailusername.textContent = `Username: Not Found`;
            detailfullname.textContent = `Full Name: Not Found`;
        }
    };

    searchbutton.addEventListener('click', async () => {
        const userid = parseInt(useridinput.value);
        const user = await fetchUserById(userid);
        updatedetailsfunction(user);
        

        
    })
});