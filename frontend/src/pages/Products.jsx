import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../services/products";
import ProductGrid from "../components/ProductGrid";
import { categories } from "../services/categories";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("categoria");
  const searchTerm = searchParams.get("buscar") ?? "";
  
  const [productList, setProductList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryList, setCategoryList] = useState([]);

  const selectedCategory =
    categoryList.find(
      (item) => item.name.toLowerCase() === categoryParam?.toLowerCase(),
    )?._id ?? "";

  useEffect(() => {
    const loadCatalog = async () => {
      setIsLoading(true);
      setError("");

      try {
        const [productData, categoryData] = await Promise.all([
          products.getAll(),
          categories.getAll(),
        ]);

        setProductList(productData.products);
        setCategoryList(categoryData.categories);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadCatalog();
  }, []);

  
const handleSearchChange = (event) => {
  const value = event.target.value;

  setSearchParams(
    (currentParams) => {
      const nextParams = new URLSearchParams(currentParams);

      if (value.trim()) {
        nextParams.set("buscar", value);
      } else {
        nextParams.delete("buscar");
      }

      return nextParams;
    },
    { replace: true },
  );
};


  
const handleCategoryChange = (event) => {
  const categoryId = event.target.value;
  const category = categoryList.find((item) => item._id === categoryId);

  setSearchParams((currentParams) => {
    const nextParams = new URLSearchParams(currentParams);

    if (category) {
      nextParams.set("categoria", category.name);
    } else {
      nextParams.delete("categoria");
    }

    return nextParams;
  });
};

  const filteredProducts = productList.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || product.category?._id === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return (
      <p className="products__status" role="status">
        Cargando productos...
      </p>
    );
  }

  if (error) {
    return (
      <p className="products__status products__status--error" role="alert">
        Error: {error}
      </p>
    );
  }

  return (
    <section className="products">
      <div className="products__header">
        <h1 className="products__title">Catálogo de productos</h1>

        <p className="products__description">
          Explora nuestro catálogo de herramientas, materiales y accesorios.
        </p>
      </div>
      <div className="products__controls">
        <div className="products__filters">
          <input
            className="products__search"
            type="search"
            aria-label="Buscar productos"
            placeholder="Buscar producto..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <select
            className="products__select"
            aria-label="Filtrar por categoría"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            <option value="">Todas las categorías</option>

            {categoryList.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <p className="products__results" role="status">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1
            ? "producto encontrado"
            : "productos encontrados"}
        </p>
      </div>

      {productList.length === 0 ? (
        <p className="products__empty">No hay productos disponibles.</p>
      ) : filteredProducts.length === 0 ? (
        <p className="products__empty">No se encontraron productos.</p>
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </section>
  );
};

export default Products;
