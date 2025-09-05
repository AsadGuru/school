/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForm } from "react-hook-form";
import axios from "axios";
import styles from "../../styles/AddSchool.module.css";

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: any) => {
    try {
      const formData = new FormData();
      Object.keys(data).forEach((key) => formData.append(key, data[key]));
      formData.append("image", data.image[0]);

      const response = await axios.post("/api/addSchool", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(response.data.message || "School added successfully!");
    } catch (error: any) {
      console.error(
        "Error adding school:",
        error.response?.data || error.message
      );
      alert(error.response?.data?.error || "Failed to add school");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.head}>Add New School</h1>
      <div>
        <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data" className={styles.form}>
        <input
          {...register("name", { required: true })}
          placeholder="School Name" className={styles.formGroup}
        />
        {errors.name && <span className={styles.error}>Name is required</span>}

        <input
          {...register("address", { required: true })}
          placeholder="Address" className={styles.formGroup}
        />
        {errors.address && <span className={styles.error}>Address is required</span>}

        <input {...register("city", { required: true })} placeholder="City" className={styles.formGroup} />
        {errors.city && <span className={styles.error}>City is required</span>}

        <input {...register("state", { required: true })} placeholder="State" className={styles.formGroup} />
        {errors.state && <span className={styles.error}>State is required</span>}

        <input
          {...register("contact", { required: true })}
          placeholder="Contact"
          type="number" className={styles.formGroup}
        />
        {errors.contact && <span className={styles.error}>Contact is required</span>}

        <input
          {...register("email_id", { required: true, pattern: /^\S+@\S+$/i })}
          placeholder="Email" className={styles.formGroup}
        />
        {errors.email_id && <span className={styles.error}>Valid email is required</span>}

        <input {...register("image", { required: true })} type="file" className={styles.formGroup} />
        {errors.image && <span className={styles.error}>Image is required</span>}

        <button type="submit" className={styles.submitButton}>Add School</button>
      </form>
      </div>
    </div>
  );
}
