import api from "./api";

export const getCategories = async (page = 1, limit = 100, search = '') => {
    const response = await api.get('/CategoriesApi', {
        params: {
            pageNumber: page,
            pageSize: limit,
            search
        }
    });

    console.log("response kategori: ", JSON.stringify(response.data));
    return response.data;
};

export const createCategory = async (payload) => {
    const response = await api.post('/CategoriesApi', payload);
    return response.data.data || response.data;
}

export const deleteCategory = async (id) => {
    await api.delete(`/CategoriesApi/${id}`);
};