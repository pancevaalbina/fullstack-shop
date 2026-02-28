const express = require('express');
const { nanoid } = require('nanoid');
const cors = require('cors');

// --- Swagger (Практика 5) ---
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
const port = 3000;

// --- Разрешаем CORS (чтобы фронтенд мог стучаться) ---
app.use(cors({
    origin: 'http://localhost:3001', // Адрес, где будет крутиться наш React
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

// --- Middleware для парсинга JSON ---
app.use(express.json());

// --- Middleware для красивого логирования запросов ---
app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
        if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
            console.log('Body:', req.body);
        }
    });
    next();
});

// --- Наша "база данных" в памяти (Практика 3) ---
// В этот раз это будут не пользователи, а ТОВАРЫ (для интернет-магазина)
let products = [
    { id: nanoid(6), name: 'Мастер и Маргарита', category: 'Классика', description: 'Великий роман Михаила Булгакова.', price: 500, stock: 10 },
    { id: nanoid(6), name: 'Война и мир (Том 1)', category: 'Классика', description: 'Эпопея Льва Толстого.', price: 600, stock: 5 },
    { id: nanoid(6), name: 'Преступление и наказание', category: 'Классика', description: 'Роман Ф.М. Достоевского.', price: 450, stock: 7 },
    { id: nanoid(6), name: '1984', category: 'Антиутопия', description: 'Роман-предупреждение Джорджа Оруэлла.', price: 550, stock: 12 },
    { id: nanoid(6), name: 'Убить пересмешника', category: 'Роман', description: 'Произведение Харпер Ли.', price: 480, stock: 3 },
    { id: nanoid(6), name: 'Маленький принц', category: 'Сказка', description: 'Философская сказка Антуана де Сент-Экзюпери.', price: 400, stock: 15 },
    { id: nanoid(6), name: 'Три товарища', category: 'Роман', description: 'Роман Эриха Марии Ремарка.', price: 520, stock: 8 },
    { id: nanoid(6), name: 'Портрет Дориана Грея', category: 'Роман', description: 'Единственный роман Оскара Уайльда.', price: 470, stock: 6 },
    { id: nanoid(6), name: 'Гарри Поттер и философский камень', category: 'Фэнтези', description: 'Первая книга о юном волшебнике.', price: 650, stock: 20 },
    { id: nanoid(6), name: 'Хоббит', category: 'Фэнтези', description: 'Повесть Дж. Р. Р. Толкина.', price: 590, stock: 9 },
];

// --- Вспомогательная функция для поиска товара ---
function findProductOr404(id, res) {
    const product = products.find(p => p.id == id);
    if (!product) {
        res.status(404).json({ error: "Product not found" });
        return null;
    }
    return product;
}

// --- Swagger configuration (Практика 5) ---
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API интернет-магазина (книги)',
            version: '1.0.0',
            description: 'Простое API для управления каталогом товаров',
        },
        servers: [
            {
                url: `http://localhost:${port}`,
                description: 'Локальный сервер',
            },
        ],
    },
    apis: ['./app.js'], // Ищем JSDoc комментарии в этом файле
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// ==================== МАРШРУТЫ (ENDPOINTS) ====================

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - category
 *         - price
 *         - stock
 *       properties:
 *         id:
 *           type: string
 *           description: Уникальный ID товара
 *         name:
 *           type: string
 *           description: Название товара
 *         category:
 *           type: string
 *           description: Категория товара
 *         description:
 *           type: string
 *           description: Описание товара
 *         price:
 *           type: number
 *           description: Цена товара
 *         stock:
 *           type: integer
 *           description: Количество на складе
 *       example:
 *         id: "abc123"
 *         name: "Война и мир"
 *         category: "Классика"
 *         description: "Эпопея Льва Толстого."
 *         price: 600
 *         stock: 5
 */

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Управление товарами
 */

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Создать новый товар
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *               - price
 *               - stock
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Товар успешно создан
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 */
app.post('/api/products', (req, res) => {
    const { name, category, description, price, stock } = req.body;
    if (!name || !category || price === undefined || stock === undefined) {
        return res.status(400).json({ error: "Missing required fields: name, category, price, stock" });
    }
    const newProduct = {
        id: nanoid(6),
        name: name.trim(),
        category: category.trim(),
        description: description ? description.trim() : '',
        price: Number(price),
        stock: Number(stock),
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Получить список всех товаров
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Список товаров
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
app.get('/api/products', (req, res) => {
    res.json(products);
});

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Получить товар по ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     responses:
 *       200:
 *         description: Данные товара
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Товар не найден
 */
app.get('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const product = findProductOr404(id, res);
    if (!product) return;
    res.json(product);
});

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: Обновить товар по ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Обновленный товар
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Нет данных для обновления
 *       404:
 *         description: Товар не найден
 */
app.patch('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const product = findProductOr404(id, res);
    if (!product) return;

    if (req.body?.name === undefined && req.body?.category === undefined && req.body?.description === undefined && req.body?.price === undefined && req.body?.stock === undefined) {
        return res.status(400).json({ error: "Nothing to update" });
    }

    const { name, category, description, price, stock } = req.body;
    if (name !== undefined) product.name = name.trim();
    if (category !== undefined) product.category = category.trim();
    if (description !== undefined) product.description = description.trim();
    if (price !== undefined) product.price = Number(price);
    if (stock !== undefined) product.stock = Number(stock);

    res.json(product);
});

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Удалить товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     responses:
 *       204:
 *         description: Товар успешно удален
 *       404:
 *         description: Товар не найден
 */
app.delete('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const exists = products.some((p) => p.id === id);
    if (!exists) return res.status(404).json({ error: "Product not found" });
    products = products.filter((p) => p.id !== id);
    res.status(204).send();
});

// --- Обработка 404 для несуществующих маршрутов ---
app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

// --- Глобальный обработчик ошибок ---
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
});

// --- Запуск сервера ---
app.listen(port, () => {
    console.log(`🚀 Сервер запущен на http://localhost:${port}`);
    console.log(`📚 Документация Swagger: http://localhost:${port}/api-docs`);
});