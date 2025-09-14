"use client";
import React, { useEffect, useState } from "react";
import productApis from "../_utils/productApis";
import ProductItem from "../_components/ProductItem";

export default function ProductsPage() {
  const [courses, setCourses] = useState([]);
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    // Fetch Courses
    const fetchCourses = async () => {
      try {
        const res = await productApis.getLatestProducts();
        setCourses(res.data.data);
      } catch (err) {
        console.error("Error fetching courses:", err);
      }
    };

    // Fetch Devices
    const fetchDevices = async () => {
      try {
        const res = await productApis.getLatestProduct2s();
        setDevices(res.data.data);
      } catch (err) {
        console.error("Error fetching devices:", err);
      }
    };

    fetchCourses();
    fetchDevices();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-indigo-100 px-6 py-12">
      {/* Main Title */}
      <h1
        className="text-4xl font-extrabold text-gray-900 mb-12 text-center animate-bounce"
      >
        Our Products
      </h1>

      {/* Devices Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold text-indigo-600 mb-8 text-center">
          Electrical Devices
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {devices.length > 0 ? (
            devices.map((device: any) => (
              <div
                  key={device.documentId}
                  className="transform transition duration-300 hover:scale-110"
                >
                  <ProductItem product={device} />
              </div>

            ))
          ) : (
            <p className="text-gray-500 text-center">
              No devices available.
            </p>
          )}
        </div>
      </section>

      {/* Courses Section */}
      <section>
        <h2 className="text-2xl font-semibold text-indigo-600 mb-8 text-center">
          Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {courses.length > 0 ? (
            courses.map((course: any) => (
              <div
                key={course.documentId}
                className="transform transition duration-300 hover:scale-105 "
              >
                <ProductItem product={course} />
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">
              No courses available.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
