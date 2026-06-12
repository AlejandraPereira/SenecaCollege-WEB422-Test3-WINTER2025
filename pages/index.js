import React, { useState, useEffect } from 'react';
import { users } from './api/users';

export default function Home() {

  // State to hold the list of users
  const [users, setUsers] = useState([]);

  // useEffect to fetch data when the component mounts
  useEffect(()=>{

    fetch('http://localhost:3000/api/users')
    .then((response)=> response.json()) // Parse the response as JSON
    .then((data)=> setUsers(data.users)) // Update the state with the list of users
    .catch((error)=> console.error('Error fetching users')) // Handle errors

  },[]) //Empty array to run only on mount
  return (
    /*In this component renders the user interface, displaying a list of users.
    uses the map() method to loop through the users array and creates a list item 
    (<li>) for each user, displaying their id and name*/
    <>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.id}: {user.name}
          </li>
        ))}
      </ul>
    </>
  );
  
}
