import { create } from 'zustand';

export const useProductStore = create((set) => ({
  products: [],
  setProducts: (products) => set({ products }),
  createProduct: async (newPrd) => {
    if (!newPrd?.name && !newPrd?.price && !newPrd?.image) {
      return { success: false, message: 'all fields are required' };
    }
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newPrd),
    });
    const data = await res.json();
    set((state) => ({ products: [...state.products, data.data] }));
    return { success: true, message: 'Product create successfully' };
  },
  fetchProducts: async () => {
    const res = await fetch('/api/products', {
      method: 'GET',
    });
    const data = await res.json();
    set({ products: data?.data });
  },
  deleteProduct: async (id) => {
    console.log({ id });

    await fetch(`/api/products/${id}`, {
      method: 'DELETE',
    });
    set((state) => ({
      products: state?.products?.filter((f) => f?._id !== id),
    }));
    return { success: true, message: 'Product deleted successfully' };
  },
  editProduct: async (id, data) => {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    const responseData = await res.json();
    console.log(responseData.data, 'responseData');
    if (!responseData)
      return { success: false, message: responseData?.message };

    set((state) => ({
      products: state?.products?.map((item) =>
        item._id === id ? responseData?.data : item
      ),
    }));
    return { success: true, message: 'Product edited successfully' };
  },
}));
