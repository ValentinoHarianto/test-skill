import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { ProductList, ProductDetail,OrderDetail,PaymentMethod,Invoice } from "./pages/Product"; 


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="/order-details" element={<OrderDetail />} />
          <Route path="/payment" element={<PaymentMethod />} />
          <Route path="/invoice" element={<Invoice />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
