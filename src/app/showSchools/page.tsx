/* eslint-disable */
'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import styles from '../../styles/ShowSchools.module.css'

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const { data } = await axios.get(`${window.location.origin}/api/getSchools`);
        setSchools(data);
      } catch (error) {
        console.error('Error fetching schools:', error);
      }
    };
    fetchSchools();
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.head}>Schools List</h1>
      <div className={styles.grid}>
        {schools.map((school: any) => (
        <div key={school._id} className={styles.card}>
          {/* <img src={school.image} alt={school.name} className={styles.image} /> */}
          <h2>Name-: {school.name}</h2>
          <p>Address-: {school.address}</p>
          <p>City-: {school.city}</p>
          <p>Contact-: {school.contact}</p>
          <p>Email-: {school.email_id}</p>
        </div>
      ))}
      </div>
    </div>
  );
}