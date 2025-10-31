import { Link } from 'react-router-dom'
import { Product } from '@/data/products'
import { motion } from 'framer-motion'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="block"
    >
      <motion.div
        className="bg-white rounded-lg shadow-md overflow-hidden"
        whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <div className="aspect-square overflow-hidden bg-gray-100">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
              {product.name}
            </h3>
            <span className="text-lg font-bold text-primary-600">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {product.description}
          </p>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {product.category}
            </span>
            {!product.inStock && (
              <span className="text-xs text-red-600 font-semibold">Out of Stock</span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
