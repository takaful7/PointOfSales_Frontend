import api from "./api";

export const getProducts = async (page = 1, limit = 10, search = '') => {
    const response = await api.get('/ProductsApi', {
        params: {
            pageNumber: page,
            pageSize: limit,
            search
        }
    });

    console.log("response produk: ", JSON.stringify(response.data));
    return response.data;
};

export const createProduct = async (payload) => {
    const response = await api.post('/ProductsApi', payload);
    return response.data;
}

export const deleteProduct = async (id) => {
    await api.delete(`/ProductsApi/${id}`);
};