'use client'

import { Button, Card } from '@/components/ui'
import { ProductImage } from '@/components/ui/product-image'
import { formatPrice } from '@/lib/format'
import { useCartStore } from '@/store/cart'
import { useToastStore } from '@/store/toast'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import Link from 'next/link'

export const CartContent = () => {
	const { items, removeItem, updateQuantity } = useCartStore()
	const addToast = useToastStore(state => state.addToast)

	const handleRemove = (productId: string, productName: string) => {
		removeItem(productId)
		addToast(`${productName} удалён из корзины`, 'info')
	}

	if (items.length === 0) {
		return (
			<Card className="text-center py-12">
				<ShoppingBag className="w-16 h-16 mx-auto mb-4 text-black/30" />
				<h2 className="text-xl font-bold mb-2">Корзина пуста</h2>
				<p className="text-black/60 mb-6">Добавьте товары из каталога</p>
				<Link href="/catalog">
					<Button>Перейти в каталог</Button>
				</Link>
			</Card>
		)
	}

	return (
		<div className="space-y-4">
			{items.map(({ product, quantity }) => (
				<Card
					key={product.id}
					hover={false}
					className="flex gap-4 items-center"
				>
					<ProductImage
						src={product.image}
						alt={product.name}
						size="sm"
						className="border-2 border-black shrink-0"
					/>

					<div className="flex-grow min-w-0">
						<h3 className="font-bold truncate">{product.name}</h3>
						<p className="text-sm text-black/60">
							{formatPrice(product.price)}
						</p>
					</div>

					<div className="flex items-center gap-2 shrink-0">
						<button
							className="p-1 hover:bg-black/5 cursor-pointer"
							onClick={() => updateQuantity(product.id, quantity - 1)}
						>
							<Minus className="w-4 h-4" />
						</button>
						<span className="w-8 text-center font-bold">{quantity}</span>
						<button
							className="p-1 hover:bg-black/5 cursor-pointer"
							onClick={() => updateQuantity(product.id, quantity + 1)}
						>
							<Plus className="w-4 h-4" />
						</button>
					</div>

					<div className="flex items-center gap-4 shrink-0">
						<span className="font-bold">
							{formatPrice(product.price * quantity)}
						</span>
						<button
							className="p-2 text-coral hover:bg-coral/10 cursor-pointer"
							onClick={() => handleRemove(product.id, product.name)}
						>
							<Trash2 className="w-5 h-5" />
						</button>
					</div>
				</Card>
			))}
		</div>
	)
}
