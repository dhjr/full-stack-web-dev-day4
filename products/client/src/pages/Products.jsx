import React, { useEffect, useState } from "react";
import axios from "axios";

function Products() {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  console.log(baseUrl);
  return <div>Products page</div>;
}

export default Products;
