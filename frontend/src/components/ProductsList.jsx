import React from 'react';
import ProductItem from './ProductItem';

export default function ProductsList({ products, onEdit, onDelete }) {
    if (!products.length) {
        return <div style={{
            padding: '18px',
            borderRadius: '12px',
            border: '1px dashed rgba(255,255,255,0.18)',
            opacity: 0.85,
            textAlign: 'center'
        }}>Товаров пока нет</div>;
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {products.map((product) => (
                <ProductItem
                    key={product.id}
                    product={product}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}