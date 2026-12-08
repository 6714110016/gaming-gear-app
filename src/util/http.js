import axios from 'axios';

const BACKEND_URL = 'https://gaming-gear-store-4b535-default-rtdb.firebaseio.com';

// 1. CREATE (เพิ่มสินค้าใหม่)
export async function storeProduct(productData) {
  const response = await axios.post(`${BACKEND_URL}/products.json`, productData);
  return response.data.name;
}

// 2. READ (ดึงรายการสินค้าทั้งหมด)
export async function fetchProducts() {
  const response = await axios.get(`${BACKEND_URL}/products.json`);
  const products = [];

  for (const key in response.data) {
    const productObj = {
      id: key,
      name: response.data[key].name,
      price: response.data[key].price,
      description: response.data[key].description,
    };
    products.push(productObj);
  }
  return products;
}

// 3. UPDATE (แก้ไขข้อมูลสินค้า)
export function updateProduct(id, productData) {
  return axios.put(`${BACKEND_URL}/products/${id}.json`, productData);
}

// 4. DELETE (ลบสินค้า)
export function deleteProduct(id) {
  return axios.delete(`${BACKEND_URL}/products/${id}.json`);
}