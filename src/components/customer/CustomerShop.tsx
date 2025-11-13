import { useState, useEffect } from 'react';
import { Search, Filter, ShoppingCart, Star, X, Plus, Minus, CreditCard, Truck, Shield, ChevronDown, Check, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { productAPI, orderAPI, paymentAPI } from '../../utils/api';
import { useCart } from '../../contexts/CartContext';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useNavigate } from 'react-router-dom';
import type { User } from '../../App';

export default function CustomerShop() {
  const navigate = useNavigate();
  const { addToCart, cart, updateQuantity, removeFromCart, clearCart, getCartTotal, getCartCount } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [showFilters, setShowFilters] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  
  // Checkout form
  const [checkoutForm, setCheckoutForm] = useState({
    address: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
    paymentMethod: 'upi'
  });

  // Payment form
  const [paymentForm, setPaymentForm] = useState({
    upiId: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchQuery, selectedCategory, priceRange, sortBy]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll();
      const productsList = Array.isArray(response) ? response : (response.data?.products || response.data || []);
      setProducts(productsList);
      setFilteredProducts(productsList);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortProducts = () => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Price range filter
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      if (max) {
        result = result.filter(p => p.price >= min && p.price <= max);
      } else {
        result = result.filter(p => p.price >= min);
      }
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredProducts(result);
  };

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  const handleCheckout = async () => {
    if (!checkoutForm.address || !checkoutForm.city || !checkoutForm.pincode) {
      toast.error('Please fill all required fields');
      return;
    }

    // If COD, process order directly
    if (checkoutForm.paymentMethod === 'cod') {
      try {
        toast.success('Order placed successfully! 🎉');
        clearCart();
        setShowCheckout(false);
        setShowCart(false);
        navigate('/customer/orders');
      } catch (error) {
        toast.error('Failed to place order');
      }
      return;
    }

    // For online payments, show payment form
    return;
  };

  const handlePayment = async () => {
    if (checkoutForm.paymentMethod === 'upi' && !paymentForm.upiId) {
      toast.error('Please enter UPI ID');
      return;
    }
    if (checkoutForm.paymentMethod === 'card' && (!paymentForm.cardNumber || !paymentForm.cardName || !paymentForm.expiryDate || !paymentForm.cvv)) {
      toast.error('Please fill all card details');
      return;
    }

    setPaymentProcessing(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      setPaymentProcessing(false);
      setPaymentSuccess(true);
      
      // Wait a bit before completing the order
      setTimeout(() => {
        toast.success('Order placed successfully! 🎉');
        clearCart();
        setShowCheckout(false);
        setPaymentSuccess(false);
        navigate('/customer/orders');
      }, 2000);
    } catch (error) {
      setPaymentProcessing(false);
      toast.error('Payment failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Shop Appliances</h1>
          <p className="text-gray-600">Browse our collection of premium smart appliances</p>
        </div>
        <Button 
          className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl relative"
          onClick={() => setShowCart(true)}
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          View Cart
          {getCartCount() > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 px-2">
              {getCartCount()}
            </Badge>
          )}
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="p-6 rounded-2xl border-0 shadow-sm">
        <div className="grid md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search products..."
                className="pl-10 rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Category Filter */}
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="rounded-xl">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="rounded-xl">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="price-low">Price (Low to High)</SelectItem>
              <SelectItem value="price-high">Price (High to Low)</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Advanced Filters Toggle */}
        <motion.div
          initial={false}
          animate={{ height: showFilters ? 'auto' : 0 }}
          className="overflow-hidden"
        >
          <div className="pt-4 mt-4 border-t border-gray-200">
            <Label className="text-gray-700 mb-2 block">Price Range</Label>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'All Prices', value: 'all' },
                { label: 'Under ₹500', value: '0-500' },
                { label: '₹500 - ₹1000', value: '500-1000' },
                { label: '₹1000 - ₹2000', value: '1000-2000' },
                { label: 'Above ₹2000', value: '2000-999999' },
              ].map(range => (
                <Button
                  key={range.value}
                  variant={priceRange === range.value ? 'default' : 'outline'}
                  className="rounded-xl"
                  onClick={() => setPriceRange(range.value)}
                >
                  {range.label}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        <Button
          variant="ghost"
          className="mt-4 text-[#0047FF]"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="w-4 h-4 mr-2" />
          {showFilters ? 'Hide' : 'Show'} Advanced Filters
          <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
        </Button>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
        </p>
        {(searchQuery || selectedCategory !== 'all' || priceRange !== 'all') && (
          <Button
            variant="ghost"
            className="text-[#0047FF]"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setPriceRange('all');
            }}
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Card key={i} className="rounded-2xl border-0 shadow-sm h-96 animate-pulse">
              <div className="bg-gray-200 h-56"></div>
              <div className="p-4 space-y-2">
                <div className="bg-gray-200 h-4 rounded"></div>
                <div className="bg-gray-200 h-6 rounded w-24"></div>
                <div className="bg-gray-200 h-10 rounded"></div>
              </div>
            </Card>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <Card className="p-12 text-center rounded-2xl border-0 shadow-sm">
          <div className="text-gray-400 mb-4">
            <ShoppingCart className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-xl text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
          <Button 
            className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setPriceRange('all');
            }}
          >
            Clear All Filters
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
              >
                <Card className="rounded-2xl border-0 shadow-sm hover:shadow-lg transition-all overflow-hidden group cursor-pointer h-full flex flex-col">
                  <div 
                    className="relative"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 h-56 overflow-hidden">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    {product.inStock ? (
                      <Badge className="absolute top-4 right-4 bg-green-500 hover:bg-green-600">
                        In Stock
                      </Badge>
                    ) : (
                      <Badge className="absolute top-4 right-4 bg-red-500 hover:bg-red-600">
                        Out of Stock
                      </Badge>
                    )}
                    {product.rating && (
                      <Badge className="absolute top-4 left-4 bg-yellow-500 hover:bg-yellow-600">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        {product.rating}
                      </Badge>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-gray-900 mb-1 line-clamp-2">{product.name}</h3>
                    <p className="text-xs text-gray-500 mb-2">{product.category}</p>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3 flex-1">{product.description}</p>
                    <div className="space-y-2">
                      <p className="text-[#0047FF] text-2xl">₹{product.price.toLocaleString()}</p>
                      <Button 
                        className="w-full bg-[#0047FF] hover:bg-[#0038CC] rounded-xl"
                        onClick={() => {
                          addToCart(product);
                          toast.success('Added to cart!');
                        }}
                        disabled={!product.inStock}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Product Details Modal */}
      <Dialog open={selectedProduct !== null} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="rounded-2xl max-w-3xl" aria-describedby={undefined}>
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedProduct.name}</DialogTitle>
              </DialogHeader>
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-80 object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Category</p>
                    <Badge>{selectedProduct.category}</Badge>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Description</p>
                    <p className="text-gray-900">{selectedProduct.description}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-gray-600 text-sm mb-1">Price</p>
                      <p className="text-[#0047FF] text-3xl">₹{selectedProduct.price.toLocaleString()}</p>
                    </div>
                    {selectedProduct.rating && (
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Rating</p>
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                          <span className="text-xl text-gray-900">{selectedProduct.rating}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  {selectedProduct.warranty && (
                    <div className="bg-green-50 p-3 rounded-xl">
                      <div className="flex items-center gap-2 text-green-700">
                        <Shield className="w-5 h-5" />
                        <span>{selectedProduct.warranty} warranty included</span>
                      </div>
                    </div>
                  )}
                  <Button 
                    className="w-full bg-[#0047FF] hover:bg-[#0038CC] rounded-xl"
                    onClick={() => {
                      addToCart(selectedProduct);
                      toast.success('Added to cart!');
                      setSelectedProduct(null);
                    }}
                    disabled={!selectedProduct.inStock}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {selectedProduct.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Shopping Cart Modal */}
      <Dialog open={showCart} onOpenChange={setShowCart}>
        <DialogContent className="rounded-2xl max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Shopping Cart ({getCartCount()} items)</DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 mb-4">Your cart is empty</p>
                <Button 
                  className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl"
                  onClick={() => setShowCart(false)}
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {cart.map((item) => (
                    <Card key={item.id} className="p-4 rounded-xl border-0 shadow-sm">
                      <div className="flex gap-4">
                        <div className="w-24 h-24 bg-gradient-to-br from-[#0047FF]/10 to-[#0066FF]/10 rounded-xl overflow-hidden flex-shrink-0">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-gray-900 mb-1">{item.name}</h4>
                          <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                          <p className="text-[#0047FF]">₹{item.price.toLocaleString()}</p>
                        </div>
                        <div className="flex flex-col items-end justify-between">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-8 h-8 p-0 rounded-lg"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-8 text-center text-gray-900">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-8 h-8 p-0 rounded-lg"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
                <div className="border-t border-gray-200 mt-6 pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-2xl text-gray-900">₹{getCartTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 rounded-xl"
                      onClick={() => {
                        clearCart();
                        toast.success('Cart cleared');
                      }}
                    >
                      Clear Cart
                    </Button>
                    <Button
                      className="flex-1 bg-[#0047FF] hover:bg-[#0038CC] rounded-xl"
                      onClick={() => {
                        setShowCart(false);
                        setShowCheckout(true);
                      }}
                    >
                      Proceed to Checkout
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Checkout Modal */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="rounded-2xl max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Checkout</DialogTitle>
          </DialogHeader>
          <div className="mt-4 space-y-6">
            {/* Order Summary */}
            <Card className="p-4 rounded-xl border-0 bg-gray-50">
              <h3 className="text-gray-900 mb-3">Order Summary</h3>
              <div className="space-y-2 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} x {item.quantity}</span>
                    <span className="text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between">
                <span className="text-gray-900">Total</span>
                <span className="text-[#0047FF] text-xl">₹{getCartTotal().toLocaleString()}</span>
              </div>
            </Card>

            {/* Delivery Address */}
            <div className="space-y-4">
              <h3 className="text-gray-900 flex items-center gap-2">
                <Truck className="w-5 h-5" />
                Delivery Address
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="address">Street Address *</Label>
                  <Input
                    id="address"
                    placeholder="Enter your address"
                    className="rounded-xl mt-1"
                    value={checkoutForm.address}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    placeholder="City"
                    className="rounded-xl mt-1"
                    value={checkoutForm.city}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, city: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    placeholder="State"
                    className="rounded-xl mt-1"
                    value={checkoutForm.state}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, state: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="pincode">Pincode *</Label>
                  <Input
                    id="pincode"
                    placeholder="Pincode"
                    className="rounded-xl mt-1"
                    value={checkoutForm.pincode}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, pincode: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    placeholder="Phone number"
                    className="rounded-xl mt-1"
                    value={checkoutForm.phone}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-4">
              <h3 className="text-gray-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Method
              </h3>
              <Select value={checkoutForm.paymentMethod} onValueChange={(val) => setCheckoutForm({ ...checkoutForm, paymentMethod: val })}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="card">Credit/Debit Card</SelectItem>
                  <SelectItem value="cod">Cash on Delivery</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Payment Form */}
            {checkoutForm.paymentMethod === 'upi' && (
              <div className="space-y-4">
                <Label htmlFor="upiId">UPI ID</Label>
                <Input
                  id="upiId"
                  placeholder="Enter your UPI ID"
                  className="rounded-xl mt-1"
                  value={paymentForm.upiId}
                  onChange={(e) => setPaymentForm({ ...paymentForm, upiId: e.target.value })}
                />
              </div>
            )}
            {checkoutForm.paymentMethod === 'card' && (
              <div className="space-y-4">
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  placeholder="Enter your card number"
                  className="rounded-xl mt-1"
                  value={paymentForm.cardNumber}
                  onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })}
                />
                <Label htmlFor="cardName">Cardholder Name</Label>
                <Input
                  id="cardName"
                  placeholder="Enter cardholder name"
                  className="rounded-xl mt-1"
                  value={paymentForm.cardName}
                  onChange={(e) => setPaymentForm({ ...paymentForm, cardName: e.target.value })}
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      placeholder="MM/YY"
                      className="rounded-xl mt-1"
                      value={paymentForm.expiryDate}
                      onChange={(e) => setPaymentForm({ ...paymentForm, expiryDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="Enter CVV"
                      className="rounded-xl mt-1"
                      value={paymentForm.cvv}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Place Order Button */}
            <Button
              className="w-full bg-[#0047FF] hover:bg-[#0038CC] rounded-xl"
              onClick={handlePayment}
              disabled={paymentProcessing}
            >
              {paymentProcessing ? 'Processing...' : 'Place Order - ₹' + getCartTotal().toLocaleString()}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Payment Success Modal */}
      <Dialog open={paymentSuccess} onOpenChange={setPaymentSuccess}>
        <DialogContent className="rounded-2xl max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>Payment Successful</DialogTitle>
          </DialogHeader>
          <div className="mt-4 space-y-6">
            <Card className="p-4 rounded-xl border-0 bg-gray-50">
              <h3 className="text-gray-900 mb-3">Order Summary</h3>
              <div className="space-y-2 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} x {item.quantity}</span>
                    <span className="text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between">
                <span className="text-gray-900">Total</span>
                <span className="text-[#0047FF] text-xl">₹{getCartTotal().toLocaleString()}</span>
              </div>
            </Card>
            <div className="text-center">
              <Check className="w-16 h-16 mx-auto text-green-500 mb-4" />
              <h3 className="text-xl text-gray-900 mb-2">Payment Successful</h3>
              <p className="text-gray-600 mb-4">Your order has been placed successfully!</p>
              <Button 
                className="bg-[#0047FF] hover:bg-[#0038CC] rounded-xl"
                onClick={() => {
                  setPaymentSuccess(false);
                  navigate('/customer/orders');
                }}
              >
                View Orders
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}