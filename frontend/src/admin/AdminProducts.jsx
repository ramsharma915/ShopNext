import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import {
    Package,
    Plus,
    Search,
    Edit,
    Trash2,
    X,
    Loader2,
    Boxes,
    IndianRupee,
    Image as ImageIcon,
    AlertCircle,
    RefreshCw
} from "lucide-react";

const Products = () => {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");

    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: ""
    });

    // Authentication
    const getToken = () => {
        const userInfo = JSON.parse(
            localStorage.getItem("userInfo") || "{}"
        );

        return userInfo.token;
    };

    // Fetch Products
    const fetchProducts = async () => {
        try {
            setLoading(true);

            const response = await fetch("/api/products", {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            });

            if (!response.ok) {
                throw new Error("Failed to fetch products.");
            }

            const data = await response.json();

            setProducts(data);

        } catch (error) {
            console.error("FETCH PRODUCTS ERROR:", error);
            toast.error(error.message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Handle Form Input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle Image
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image must be less than 5MB.");
            return;
        }

        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    // Reset Form
    const resetForm = () => {
        setFormData({
            name: "",
            description: "",
            price: "",
            stock: "",
            category: ""
        });

        setImage(null);
        setPreview("");
        setEditingProduct(null);
        setShowModal(false);
    };

    // Open Add Modal
    const handleAddProduct = () => {
        resetForm();
        setShowModal(true);
    };

    // Open Edit Modal
    const handleEditProduct = (product) => {

        setEditingProduct(product);

        setFormData({
            name: product.name || "",
            description: product.description || "",
            price: product.price ?? "",
            stock: product.stock ?? "",
            category: product.category || ""
        });

        setImage(null);
        setPreview(product.imagesUrl || "");

        setShowModal(true);
    };

    // Add / Update Product
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.description.trim() ||
            !formData.category.trim() ||
            formData.price === "" ||
            formData.stock === ""
        ) {
            toast.error("Please fill all required fields.");
            return;
        }

        if (
            !Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0 ||
            !Number.isInteger(Number(formData.stock)) ||
            Number(formData.stock) < 0
        ) {
            toast.error("Please enter a valid price and stock.");
            return;
        }

        if (!editingProduct && !image) {
            toast.error("Please upload a product image.");
            return;
        }

        try {
            setSubmitting(true);

            const data = new FormData();

            data.append("name", formData.name.trim());
            data.append("description", formData.description.trim());
            data.append("price", formData.price);
            data.append("stock", formData.stock);
            data.append("category", formData.category.trim());

            if (image) {
                data.append("imagesUrl", image);
            }

            const url = editingProduct
                ? `/api/products/${editingProduct._id}`
                : "/api/products";

            const response = await fetch(url, {
                method: editingProduct ? "PUT" : "POST",

                headers: {
                    Authorization: `Bearer ${getToken()}`
                },

                body: data
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Something went wrong."
                );
            }

            toast.success(
                editingProduct
                    ? "Product updated successfully!"
                    : "Product added successfully!"
            );

            resetForm();
            fetchProducts();

        } catch (error) {
            console.error("PRODUCT SUBMIT ERROR:", error);
            toast.error(error.message);

        } finally {
            setSubmitting(false);
        }
    };

    // Delete Product
    const handleDeleteProduct = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(`/api/products/${id}`, {
                method: "DELETE",

                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Failed to delete product."
                );
            }

            setProducts((prev) =>
                prev.filter((product) => product._id !== id)
            );

            toast.success("Product deleted successfully!");

        } catch (error) {
            console.error("DELETE PRODUCT ERROR:", error);
            toast.error(error.message);
        }
    };

    // Categories
    const categories = [
        "All",
        ...new Set(
            products.map((product) => product.category).filter(Boolean)
        )
    ];

    // Search and Filter
    const filteredProducts = products.filter((product) => {

        const matchesSearch = product.name
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            categoryFilter === "All" ||
            product.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    // Loading Screen
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader2
                        size={38}
                        className="animate-spin text-blue-600 mx-auto"
                    />

                    <p className="text-gray-500 mt-4 font-medium">
                        Loading products...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                    <div>
                        <p className="text-sm text-blue-600 font-semibold mb-2">
                            ADMIN / PRODUCTS
                        </p>

                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                            Products Management
                        </h1>

                        <p className="text-gray-500 mt-2 text-sm">
                            Manage your ShopNext store products.
                        </p>
                    </div>

                    <div className="flex gap-3">

                        <button
                            onClick={fetchProducts}
                            className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-100 transition"
                        >
                            <RefreshCw size={18} />
                        </button>

                        <button
                            onClick={handleAddProduct}
                            className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition shadow-sm"
                        >
                            <Plus size={20} />
                            Add Product
                        </button>

                    </div>

                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-gray-500 text-sm">
                                    Total Products
                                </p>

                                <h2 className="text-2xl font-bold mt-2">
                                    {products.length}
                                </h2>
                            </div>

                            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                <Package size={24} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-gray-500 text-sm">
                                    In Stock
                                </p>

                                <h2 className="text-2xl font-bold mt-2">
                                    {products.filter(
                                        (p) => Number(p.stock) > 0
                                    ).length}
                                </h2>
                            </div>

                            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                                <Boxes size={24} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-gray-500 text-sm">
                                    Out of Stock
                                </p>

                                <h2 className="text-2xl font-bold mt-2">
                                    {products.filter(
                                        (p) => Number(p.stock) === 0
                                    ).length}
                                </h2>
                            </div>

                            <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                                <AlertCircle size={24} />
                            </div>
                        </div>
                    </div>

                </div>

                {/* Search and Filter */}
                <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-6 shadow-sm">

                    <div className="flex flex-col md:flex-row gap-4">

                        <div className="relative flex-1">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                        >
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category === "All"
                                        ? "All Categories"
                                        : category}
                                </option>
                            ))}
                        </select>

                    </div>

                </div>

                {/* Products Table */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

                    <div className="flex justify-between items-center p-5 border-b border-gray-100">

                        <h2 className="font-bold text-lg text-gray-900">
                            All Products
                        </h2>

                        <span className="text-sm text-gray-500">
                            {filteredProducts.length} Products
                        </span>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                                <tr>
                                    <th className="px-6 py-4">Product</th>
                                    <th className="px-6 py-4">Category</th>
                                    <th className="px-6 py-4">Price</th>
                                    <th className="px-6 py-4">Stock</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">

                                {filteredProducts.length > 0 ? (

                                    filteredProducts.map((product) => (

                                        <tr
                                            key={product._id}
                                            className="hover:bg-gray-50 transition"
                                        >

                                            {/* Product */}
                                            <td className="px-6 py-4">

                                                <div className="flex items-center gap-3 min-w-52">

                                                    {product.imagesUrl ? (
                                                        <img
                                                            src={product.imagesUrl}
                                                            alt={product.name}
                                                            className="w-12 h-12 object-cover rounded-xl border border-gray-200"
                                                        />
                                                    ) : (
                                                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                                                            <ImageIcon className="text-gray-400" />
                                                        </div>
                                                    )}

                                                    <div>
                                                        <p className="font-semibold text-gray-800 text-sm">
                                                            {product.name}
                                                        </p>

                                                        <p className="text-xs text-gray-400 mt-1">
                                                            ID: {product._id.slice(-8)}
                                                        </p>
                                                    </div>

                                                </div>

                                            </td>

                                            {/* Category */}
                                            <td className="px-6 py-4">
                                                <span className="text-sm text-gray-600">
                                                    {product.category}
                                                </span>
                                            </td>

                                            {/* Price */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center text-sm font-semibold text-gray-800">
                                                    <IndianRupee size={14} />
                                                    {product.price}
                                                </div>
                                            </td>

                                            {/* Stock */}
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-medium text-gray-700">
                                                    {product.stock}
                                                </span>
                                            </td>

                                            {/* Status */}
                                            <td className="px-6 py-4">

                                                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                                                    Number(product.stock) > 0
                                                        ? "bg-green-50 text-green-700"
                                                        : "bg-red-50 text-red-700"
                                                }`}>
                                                    {Number(product.stock) > 0
                                                        ? "In Stock"
                                                        : "Out of Stock"}
                                                </span>

                                            </td>

                                            {/* Actions */}
                                            <td className="px-6 py-4">

                                                <div className="flex items-center justify-center gap-2">

                                                    <button
                                                        onClick={() => handleEditProduct(product)}
                                                        className="p-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition"
                                                        title="Edit Product"
                                                    >
                                                        <Edit size={17} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleDeleteProduct(product._id)}
                                                        className="p-2.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition"
                                                        title="Delete Product"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="6" className="py-16 text-center">

                                            <Package
                                                size={45}
                                                className="mx-auto text-gray-300 mb-3"
                                            />

                                            <h3 className="font-semibold text-gray-700">
                                                No Products Found
                                            </h3>

                                            <p className="text-gray-400 text-sm mt-1">
                                                Try another search or add a new product.
                                            </p>

                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

            {/* Add / Edit Modal */}
            {showModal && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                    <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl">

                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-5 border-b border-gray-100 sticky top-0 bg-white z-10">

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    {editingProduct
                                        ? "Update Product"
                                        : "Add New Product"}
                                </h2>

                                <p className="text-gray-500 text-sm mt-1">
                                    Enter your product information below.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="p-5 space-y-5">

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Product Name *
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter product name"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Description *
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="Enter product description"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none resize-none focus:border-blue-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Price (₹) *
                                    </label>

                                    <input
                                        type="number"
                                        name="price"
                                        min="0.01"
                                        step="0.01"
                                        value={formData.price}
                                        onChange={handleChange}
                                        placeholder="Enter price"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Stock *
                                    </label>

                                    <input
                                        type="number"
                                        name="stock"
                                        min="0"
                                        step="1"
                                        value={formData.stock}
                                        onChange={handleChange}
                                        placeholder="Enter stock"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                                    />
                                </div>

                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Category *
                                </label>

                                <input
                                    type="text"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    placeholder="e.g. Electronics"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* Image Upload */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Product Image *
                                    {editingProduct && (
                                        <span className="text-gray-400 font-normal">
                                            {" "}(Optional when updating)
                                        </span>
                                    )}
                                </label>

                                <label
                                    htmlFor="product-image"
                                    className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-5 cursor-pointer hover:bg-gray-50 transition"
                                >

                                    {preview ? (

                                        <img
                                            src={preview}
                                            alt="Preview"
                                            className="w-full h-40 object-contain rounded-lg"
                                        />

                                    ) : (

                                        <>
                                            <ImageIcon
                                                size={35}
                                                className="text-gray-400 mb-2"
                                            />

                                            <p className="text-sm text-gray-600 font-medium">
                                                Click to upload image
                                            </p>

                                            <p className="text-xs text-gray-400 mt-1">
                                                PNG, JPG or WEBP (Max 5MB)
                                            </p>
                                        </>
                                    )}

                                    <input
                                        id="product-image"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />

                                </label>

                                {image && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setImage(null);
                                            setPreview(
                                                editingProduct?.imagesUrl || ""
                                            );
                                        }}
                                        className="text-red-500 text-xs mt-2"
                                    >
                                        Remove selected image
                                    </button>
                                )}

                            </div>

                            {/* Modal Buttons */}
                            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-3">

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    disabled={submitting}
                                    className="px-5 py-3 border border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold disabled:opacity-60"
                                >

                                    {submitting ? (
                                        <>
                                            <Loader2
                                                size={19}
                                                className="animate-spin"
                                            />

                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Plus size={19} />

                                            {editingProduct
                                                ? "Update Product"
                                                : "Add Product"}
                                        </>
                                    )}

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Products;
