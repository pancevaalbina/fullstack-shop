import React, { useEffect, useState } from 'react';

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');

    useEffect(() => {
        if (!open) return;
        if (initialProduct) {
            setName(initialProduct.name ?? '');
            setCategory(initialProduct.category ?? '');
            setDescription(initialProduct.description ?? '');
            setPrice(initialProduct.price != null ? String(initialProduct.price) : '');
            setStock(initialProduct.stock != null ? String(initialProduct.stock) : '');
        } else {
            setName('');
            setCategory('');
            setDescription('');
            setPrice('');
            setStock('');
        }
    }, [open, initialProduct]);

    if (!open) return null;

    const title = mode === 'edit' ? 'Редактирование товара' : 'Создание товара';

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedName = name.trim();
        const trimmedCategory = category.trim();
        const trimmedDesc = description.trim();
        const parsedPrice = Number(price);
        const parsedStock = Number(stock);

        if (!trimmedName) {
            alert('Введите название товара');
            return;
        }
        if (!trimmedCategory) {
            alert('Введите категорию');
            return;
        }
        if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
            alert('Введите корректную цену (больше 0)');
            return;
        }
        if (!Number.isInteger(parsedStock) || parsedStock < 0) {
            alert('Введите корректное количество на складе (целое число >= 0)');
            return;
        }

        onSubmit({
            id: initialProduct?.id,
            name: trimmedName,
            category: trimmedCategory,
            description: trimmedDesc,
            price: parsedPrice,
            stock: parsedStock,
        });
    };

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 1000
        }} onMouseDown={onClose}>
            <div style={{
                width: '100%',
                maxWidth: '500px',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                background: '#0f1526',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.35)',
                overflow: 'hidden'
            }} onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
                <div style={{
                    padding: '16px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.10)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{title}</div>
                    <button style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        background: 'transparent',
                        color: 'inherit',
                        cursor: 'pointer',
                        fontSize: '1.2rem'
                    }} onClick={onClose} aria-label="Закрыть">
                        ✕
                    </button>
                </div>
                <form style={{
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                }} onSubmit={handleSubmit}>
                    <label style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '13px',
                        opacity: 0.95
                    }}>
                        Название *
                        <input
                            style={{
                                padding: '10px 12px',
                                borderRadius: '12px',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                background: 'rgba(255, 255, 255, 0.04)',
                                color: 'inherit',
                                outline: 'none'
                            }}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Например, Война и мир"
                            autoFocus
                        />
                    </label>
                    <label style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '13px',
                        opacity: 0.95
                    }}>
                        Категория *
                        <input
                            style={{
                                padding: '10px 12px',
                                borderRadius: '12px',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                background: 'rgba(255, 255, 255, 0.04)',
                                color: 'inherit',
                                outline: 'none'
                            }}
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="Например, Классика"
                        />
                    </label>
                    <label style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '13px',
                        opacity: 0.95
                    }}>
                        Описание
                        <textarea
                            style={{
                                padding: '10px 12px',
                                borderRadius: '12px',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                background: 'rgba(255, 255, 255, 0.04)',
                                color: 'inherit',
                                outline: 'none',
                                minHeight: '80px',
                                resize: 'vertical'
                            }}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Краткое описание товара"
                        />
                    </label>
                    <label style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '13px',
                        opacity: 0.95
                    }}>
                        Цена (₽) *
                        <input
                            style={{
                                padding: '10px 12px',
                                borderRadius: '12px',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                background: 'rgba(255, 255, 255, 0.04)',
                                color: 'inherit',
                                outline: 'none'
                            }}
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="Например, 550"
                            inputMode="numeric"
                        />
                    </label>
                    <label style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '13px',
                        opacity: 0.95
                    }}>
                        Количество на складе *
                        <input
                            style={{
                                padding: '10px 12px',
                                borderRadius: '12px',
                                border: '1px solid rgba(255, 255, 255, 0.12)',
                                background: 'rgba(255, 255, 255, 0.04)',
                                color: 'inherit',
                                outline: 'none'
                            }}
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            placeholder="Например, 10"
                            inputMode="numeric"
                        />
                    </label>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '8px',
                        marginTop: '16px'
                    }}>
                        <button type="button" style={{
                            padding: '8px 10px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255,255,255,0.14)',
                            background: 'transparent',
                            color: 'inherit',
                            cursor: 'pointer'
                        }} onClick={onClose}>
                            Отмена
                        </button>
                        <button type="submit" style={{
                            padding: '8px 10px',
                            borderRadius: '10px',
                            border: '1px solid rgba(99,102,241,0.55)',
                            background: 'rgba(99,102,241,0.18)',
                            color: 'inherit',
                            cursor: 'pointer'
                        }}>
                            {mode === 'edit' ? 'Сохранить' : 'Создать'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}