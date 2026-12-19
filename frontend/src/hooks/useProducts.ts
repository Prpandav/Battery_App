import { useState, useEffect, useCallback } from 'react';
import { productService } from '../services';
import type { Product, FilterState } from '../types';

export function useProducts(filters: FilterState) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await productService.getAll(filters.category, filters.search);
        if (!cancelled) setProducts(res.data);
      } catch (err) {
        if (!cancelled) {
          setProducts([]);
          setError(err instanceof Error ? err.message : 'Failed to load products');
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchProducts();
    return () => { cancelled = true; };
  }, [filters.category, filters.search, reloadKey]);

  return { products, isLoading, error, refetch };
}

export function useProduct(slug: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await productService.getBySlug(slug);
        if (!cancelled) setProduct(res.data);
      } catch (err) {
        if (!cancelled) {
          setProduct(null);
          setError(err instanceof Error ? err.message : 'Product not found');
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    if (slug) fetchProduct();
    return () => { cancelled = true; };
  }, [slug, reloadKey]);

  return { product, isLoading, error, refetch };
}

export function useProductById(id: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await productService.getById(id);
        if (!cancelled) setProduct(res.data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Product not found');
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    if (id) fetchProduct();
    return () => { cancelled = true; };
  }, [id]);

  return { product, isLoading, error };
}
