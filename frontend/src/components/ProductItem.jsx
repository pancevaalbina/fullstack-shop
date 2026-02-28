import React from 'react';

export default function ProductItem({ product, onEdit, onDelete }) {
    return (
        <div style={{
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.10)',
            background: 'rgba(255, 255, 255, 0.03)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '12px'
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap'
            }}>
                <div style={{ opacity: 0.7, fontSize: '0.8rem' }}>#{product.id}</div>
                <div style={{ fontWeight: 600 }}>{product.name}</div>
                <div style={{
                    opacity: 0.85,
                    fontSize: '0.8rem',
                    background: 'rgba(255, 255, 255, 0.03)',
                    padding: '2px 8px',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.10)'
                }}>{product.category}</div>
                <div style={{ fontWeight: 600, color: 'rgba(99, 102, 241, 0.55)' }}>{product.price} ₽</div>
                <div style={{ opacity: 0.85, fontSize: '0.85rem' }}>📦 {product.stock} шт.</div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{
                    padding: '8px 10px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: 'transparent',
                    color: 'inherit',
                    cursor: 'pointer'
                }} onClick={() => onEdit(product)}>
                    ✏️ Ред.
                </button>
                <button style={{
                    padding: '8px 10px',
                    borderRadius: '10px',
                    border: '1px solid rgba(239,68,68,0.45)',
                    background: 'rgba(239,68,68,0.12)',
                    color: 'inherit',
                    cursor: 'pointer'
                }} onClick={() => onDelete(product.id)}>
                    🗑️ Уд.
                </button>
            </div>
        </div>
    );
}