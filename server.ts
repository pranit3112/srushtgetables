import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  getProducts,
  saveProducts,
  getCoupons,
  saveCoupons,
  getCustomers,
  saveCustomers,
  getOrders,
  saveOrders
} from './server/db';
import { Product, Coupon, Order, UserProfile, OrderStatus } from './src/types';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // -----------------------------------------------------
  // API Routes
  // -----------------------------------------------------

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // --- PRODUCTS ENDPOINTS ---

  // Get all products
  app.get('/api/products', async (req, res) => {
    try {
      const products = await getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve products' });
    }
  });

  // Create new product
  app.post('/api/products', async (req, res) => {
    try {
      const { name, nameHindi, nameMarathi, category, price, discountPrice, unit, stock, image, description } = req.body;
      
      if (!name || !category || !price || !unit || stock === undefined) {
        return res.status(400).json({ error: 'Missing required product fields (name, category, price, unit, stock)' });
      }

      const products = await getProducts();
      const newProduct: Product = {
        id: `p-${Date.now()}`,
        name: name.trim(),
        nameHindi: (nameHindi || name).trim(),
        nameMarathi: (nameMarathi || name).trim(),
        category,
        price: Number(price),
        discountPrice: discountPrice ? Number(discountPrice) : undefined,
        unit: unit.trim(),
        availableUnits: [unit.trim()],
        stock: Number(stock),
        image: image || 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=600',
        images: [image || 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=600'],
        description: description || `Premium organically grown ${name}. Sorted locally for quality check.`,
        descriptionHindi: `प्रीमियम रूप से विकसित ${name}। गुणवत्ता जांच के लिए स्थानीय रूप से छांटा गया।`,
        descriptionMarathi: `प्रीमियम पणे पिकवलेले ${name}. चांगल्या दर्जासाठी स्थानिक रित्या निवडलेले.`,
        nutrition: { calories: '30 kcal', protein: '1.2g', carbs: '6g', fiber: '1.5g' },
        storage: 'Keep in refrigerator. Consume fresh.',
        storageHindi: 'रेफ्रिजरेटर में रखें। ताजा सेवन करें।',
        storageMarathi: 'फ्रिज मध्ये ठेवावे. ताजेच खावे.',
        rating: 4.5,
        reviews: []
      };

      products.unshift(newProduct);
      await saveProducts(products);
      res.status(201).json(newProduct);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create product' });
    }
  });

  // Update product stock, price, discountPrice
  app.put('/api/products/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const { stock, price, discountPrice } = req.body;

      const products = await getProducts();
      const productIndex = products.findIndex((p) => p.id === id);

      if (productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
      }

      const updatedProduct = { ...products[productIndex] };
      if (stock !== undefined) updatedProduct.stock = Number(stock);
      if (price !== undefined) updatedProduct.price = Number(price);
      if (discountPrice !== undefined) {
        updatedProduct.discountPrice = discountPrice ? Number(discountPrice) : undefined;
      }

      products[productIndex] = updatedProduct;
      await saveProducts(products);
      res.json(updatedProduct);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update product' });
    }
  });

  // Delete product
  app.delete('/api/products/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const products = await getProducts();
      const filtered = products.filter((p) => p.id !== id);

      if (products.length === filtered.length) {
        return res.status(404).json({ error: 'Product not found' });
      }

      await saveProducts(filtered);
      res.json({ success: true, message: 'Product deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete product' });
    }
  });

  // --- COUPONS ENDPOINTS ---

  // Get all coupons
  app.get('/api/coupons', async (req, res) => {
    try {
      const coupons = await getCoupons();
      res.json(coupons);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve coupons' });
    }
  });

  // Create new coupon
  app.post('/api/coupons', async (req, res) => {
    try {
      const { code, discountType, value, minOrder, description } = req.body;
      
      if (!code || !discountType || value === undefined || minOrder === undefined) {
        return res.status(400).json({ error: 'Missing required coupon fields' });
      }

      const coupons = await getCoupons();
      const newCoupon: Coupon = {
        code: code.toUpperCase().trim(),
        discountType,
        value: Number(value),
        minOrder: Number(minOrder),
        description: description || `Get ₹${value} off on orders above ₹${minOrder}`,
        descriptionHindi: `₹${minOrder} से अधिक के ऑर्डर पर ₹${value} की छूट`,
        descriptionMarathi: `₹${minOrder} पेक्षा जास्त ऑर्डर्सवर ₹${value} सूट`
      };

      coupons.unshift(newCoupon);
      await saveCoupons(coupons);
      res.status(201).json(newCoupon);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create coupon' });
    }
  });

  // --- CUSTOMERS ENDPOINTS ---

  // Get all customers
  app.get('/api/customers', async (req, res) => {
    try {
      const customers = await getCustomers();
      res.json(customers);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve customers' });
    }
  });

  // Login or Register a customer profile
  app.post('/api/customers/login-or-signup', async (req, res) => {
    try {
      const { email, name, phone } = req.body;

      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      const customers = await getCustomers();
      const formattedEmail = email.trim().toLowerCase();
      
      let customer = customers.find((c) => c.email.toLowerCase() === formattedEmail);

      if (!customer) {
        // Sign up!
        if (!name) {
          return res.status(400).json({ error: 'Name is required for registering new profile' });
        }
        
        customer = {
          name: name.trim(),
          email: email.trim(),
          phone: (phone || '+91 98765 43210').trim(),
          savedAddresses: [],
          loyaltyPoints: 50, // Signup bonus
          referralCode: `VEG${Math.floor(100 + Math.random() * 900)}${name.substring(0, 2).replace(/[^a-zA-Z]/g, 'X').toUpperCase()}`,
          referredCount: 0
        };

        customers.push(customer);
        await saveCustomers(customers);
      }

      res.json(customer);
    } catch (error) {
      res.status(500).json({ error: 'Failed to login or register customer' });
    }
  });

  // Update a customer profile
  app.put('/api/customers/:email', async (req, res) => {
    try {
      const { email } = req.params;
      const profileUpdates = req.body;
      const customers = await getCustomers();
      const formattedEmail = email.trim().toLowerCase();
      
      const customerIndex = customers.findIndex((c) => c.email.toLowerCase() === formattedEmail);
      if (customerIndex === -1) {
        return res.status(404).json({ error: 'Customer not found' });
      }

      const updatedCustomer = {
        ...customers[customerIndex],
        ...profileUpdates,
        email: customers[customerIndex].email // Keep email immutable
      };

      customers[customerIndex] = updatedCustomer;
      await saveCustomers(customers);
      res.json(updatedCustomer);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update customer profile' });
    }
  });

  // --- ORDERS ENDPOINTS ---

  // Get all orders
  app.get('/api/orders', async (req, res) => {
    try {
      const orders = await getOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve orders' });
    }
  });

  // Place order
  app.post('/api/orders', async (req, res) => {
    try {
      const {
        userEmail,
        items,
        subtotal,
        deliveryCharge,
        discount,
        total,
        deliverySlot,
        address,
        paymentMethod
      } = req.body;

      if (!items || !Array.isArray(items) || items.length === 0 || !address || !address.text) {
        return res.status(400).json({ error: 'Invalid order parameters' });
      }

      const products = await getProducts();
      
      // Verification of stock
      for (const item of items) {
        const product = products.find((p) => p.id === item.productId);
        if (!product) {
          return res.status(400).json({ error: `Product ${item.name} not found` });
        }
        if (product.stock < item.quantity) {
          return res.status(400).json({ error: `Product ${product.name} only has ${product.stock} units left in stock!` });
        }
      }

      // Deduct stock
      const updatedProducts = products.map((p) => {
        const orderedItem = items.find((item) => item.productId === p.id);
        if (orderedItem) {
          return { ...p, stock: Math.max(0, p.stock - orderedItem.quantity) };
        }
        return p;
      });
      await saveProducts(updatedProducts);

      // Save order
      const orders = await getOrders();
      const newOrder: Order = {
        id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
        userEmail: userEmail || '',
        items,
        subtotal: Number(subtotal),
        deliveryCharge: Number(deliveryCharge),
        discount: Number(discount),
        total: Number(total),
        status: 'pending' as OrderStatus, // Default is pending
        timestamp: new Date().toISOString(),
        deliverySlot: deliverySlot || 'Express Delivery (Within 2 Hours)',
        address: {
          lat: address.lat || 18.5204,
          lng: address.lng || 73.8567,
          text: address.text
        },
        paymentMethod: paymentMethod || 'cod',
        estimatedDeliveryTime: '35 mins',
        deliveryPartner: {
          name: 'Ramesh Sawant',
          phone: '+91 98334 12345',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
        }
      };

      orders.unshift(newOrder);
      await saveOrders(orders);

      // Update customer saved address & loyalty points
      if (userEmail) {
        const customers = await getCustomers();
        const formattedEmail = userEmail.trim().toLowerCase();
        const customerIdx = customers.findIndex((c) => c.email.toLowerCase() === formattedEmail);
        
        if (customerIdx > -1) {
          const cust = { ...customers[customerIdx] };
          if (!cust.savedAddresses.includes(address.text)) {
            cust.savedAddresses.push(address.text);
          }
          const pointsEarned = Math.round(Number(total) / 10);
          cust.loyaltyPoints += pointsEarned;
          customers[customerIdx] = cust;
          await saveCustomers(customers);
        }
      }

      res.status(201).json(newOrder);
    } catch (error) {
      res.status(500).json({ error: 'Failed to place order' });
    }
  });

  // Update order status
  app.put('/api/orders/:id/status', async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({ error: 'Status is required' });
      }

      const orders = await getOrders();
      const orderIdx = orders.findIndex((o) => o.id === id);

      if (orderIdx === -1) {
        return res.status(404).json({ error: 'Order not found' });
      }

      orders[orderIdx].status = status as OrderStatus;
      await saveOrders(orders);
      res.json(orders[orderIdx]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update order status' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
