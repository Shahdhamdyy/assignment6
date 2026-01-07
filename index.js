const express = require('express')
const supplierRoutes = require('./src/modules/suppliers/supplier.controller')
const productRoutes = require('./src/modules/products/product.controller')
const salesRoutes = require('./src/modules/sales/sales.controller')
const app = express()
const port = 3000
app.use(express.json())
app.use(supplierRoutes)
app.use(productRoutes)
app.use(salesRoutes)






app.listen(port, () => {
    console.log(`server is running on port ${port} :)`)
})