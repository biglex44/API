// src/UserList.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  const [listOfUsers, setListOfUsers] = useState([]); // to store user data
  const [loading, setLoading] = useState(true); // to handle loading state

  // Fetch users data from JSONPlaceholder
  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setListOfUsers(response.data); // store data in the state
        setLoading(false); // set loading to false once data is fetched
      })
      .catch(error => {
        console.error('Error fetching the user data:', error);
        setLoading(false); // handle error and stop loading
      });
  }, []);

  // Render loading message or list of users
  return (
    <div className="user-list">
      <h1>User List</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {listOfUsers.map(user => (
            <li key={user.id}>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p>{user.address.city}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;
