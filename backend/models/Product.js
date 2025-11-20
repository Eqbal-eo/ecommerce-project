
// بيانات مؤقتة (بدل قاعدة البيانات)
let products = [
    { id: 1, name: "Product 1", price: 19.99 },
    { id: 2, name: "Product 2", price: 29.99 },
    { id: 3, name: "Product 3", price: 39.99 },
];

// جلب كل المنتجات
const getAllProducts = () => {
    return products;
};

// جلب منتج واحد بالـ id
const getProductById = (id) => {
    return products.find((p) => p.id === id);
};

// إنشاء منتج جديد
const createProduct = ({ name, price }) => {
    const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        name,
        price,
    };

    products.push(newProduct); // إضافة المنتج الجديد إلى القائمة
    return newProduct;
};

// تحديث منتج
const updateProduct = (id, { name, price }) => {
    const productIndex = products.findIndex((p) => p.id === id);
    if (!product) return null;

    if (name) product.name = name;
    if (price != null) product.price = price;
    return product;
};

// حذف منتج
const deleteProduct = (id) => {
    const index = products.findIndex((p) => p.id === id); 
    if (index === -1) return false;

    const deleted = products.splice(index, 1);
    return deleted[0];

};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
