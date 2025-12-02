import { useState, useEffect } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom"
import { productsData } from "../data/product"
import { Building2, Wallet } from 'lucide-react'
import { Copy } from "lucide-react";


export function ProductList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [showRegionFilter, setShowRegionFilter] = useState(false)
  const [showTypeFilter, setShowTypeFilter] = useState(false)

  const navigate = useNavigate()

  const filteredProducts = productsData.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRegion = selectedRegion === "all" || product.region.includes(selectedRegion)
    const matchesType = selectedType === "all" || product.type.toLowerCase() === selectedType.toLowerCase()
    return matchesSearch && matchesRegion && matchesType
  })

  return (
    <div className="min-h-screen bg-[#3d3d8e]">

      <div className="bg-[#3d3d8e] text-white p-4">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate("/")} className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold">Travel eSIM</h1>
        </div>


        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Cari Produk yang Anda Mau"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#5a5a9e] text-white placeholder-gray-300 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-white pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex gap-3">
          <div className="relative">
            <button
              onClick={() => {
                setShowRegionFilter(!showRegionFilter)
                setShowTypeFilter(false)
              }}
              className="bg-transparent border-2 border-white text-white rounded-full px-6 py-2 flex items-center gap-2"
            >
              {selectedRegion === "all" ? "Semua Region" : selectedRegion}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showRegionFilter && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
                  onClick={() => setShowRegionFilter(false)}
                />

                <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-lg p-6 z-50 animate-slide-in">
                  <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>

                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-900 text-lg">Pilih Region</h3>
                    <button onClick={() => setSelectedRegion("all")} className="text-blue-600 text-sm font-medium">
                      Reset
                    </button>
                  </div>

                  <div className="mb-6 max-h-[50vh] overflow-y-auto">
                    {["all", "Asia", "Amerika", "Oseania", "Eropa", "Afrika"].map((region) => (
                      <label key={region} className="flex items-center gap-3 mb-4 cursor-pointer py-2">
                        <input
                          type="radio"
                          name="region"
                          checked={selectedRegion === region}
                          onChange={() => setSelectedRegion(region)}
                          className="w-5 h-5 accent-[#3d3d8e]"
                        />
                        <span className="text-gray-900 text-base">{region === "all" ? "Semua Region" : region}</span>
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={() => setShowRegionFilter(false)}
                    className="w-full bg-[#3d3d8e] text-white rounded-full py-4 font-medium"
                  >
                    Terapkan
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => {
                setShowTypeFilter(!showTypeFilter)
                setShowRegionFilter(false)
              }}
              className="bg-transparent border-2 border-white text-white rounded-full px-6 py-2 flex items-center gap-2"
            >
              {selectedType === "all" ? "Semua Jenis" : selectedType}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showTypeFilter && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
                  onClick={() => setShowTypeFilter(false)}
                />

                <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-lg p-6 z-50">
                  <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>

                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-900 text-lg">Pilih Jenis Produk</h3>
                    <button onClick={() => setSelectedType("all")} className="text-blue-600 text-sm font-medium">
                      Reset
                    </button>
                  </div>

                  <div className="mb-6 max-h-[50vh] overflow-y-auto">
                    {["all", "Instant", "Topupable"].map((type) => (
                      <label key={type} className="flex items-center gap-3 mb-4 cursor-pointer py-2">
                        <input
                          type="radio"
                          name="type"
                          checked={selectedType === type}
                          onChange={() => setSelectedType(type)}
                          className="w-5 h-5 accent-[#3d3d8e]"
                        />
                        <span className="text-gray-900 text-base">{type === "all" ? "Semua Jenis" : type}</span>
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={() => setShowTypeFilter(false)}
                    className="w-full bg-[#3d3d8e] text-white rounded-full py-4 font-medium"
                  >
                    Terapkan
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="bg-gray-100 rounded-t-3xl mt-6 p-4 min-h-screen">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-500 text-lg font-medium">Tidak ada produk yang ditemukan</p>
            <p className="text-gray-400 text-sm mt-2">Coba ubah filter atau kata kunci pencarian</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => navigate(`/product/${product.id}`)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow"
              >
                <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />

                <div className="p-3">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-2">Region {product.region}</p>

                  <div className="flex items-center gap-2 mb-3">
                    {product.type === "Instant" ? (
                      <>
                        <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                        </svg>
                        <span className="text-gray-700 text-sm">Instant</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-700 text-sm">Topupable</span>
                      </>
                    )}
                  </div>

                  <p className="text-[#3d3d8e] font-bold text-lg">Rp{product.price.toLocaleString("id-ID")}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function ProductDetail() {
  const { productId } = useParams()
  const navigate = useNavigate()

  const product = productsData.find((item) => String(item.id) === String(productId))


const [selectedData, setSelectedData] = useState(
  product?.dataOptions?.[0]?.value || "3GB"
);

const [selectedDuration, setSelectedDuration] = useState(
  product?.durationOptions?.[0]?.value || 7
);


  if (!product) {
    return <div className="p-6 text-center text-red-600 font-bold">Produk tidak ditemukan</div>
  }

  const handleOrder = () => {
    if (!selectedData || !selectedDuration) {
      alert("Pilih ukuran data dan jumlah hari terlebih dahulu")
      return
    }

    navigate("/order-details", {
      state: {
        orderData: {
          productId: product.id,
          name: product.name,
          region: product.region,
          price: product.price,
          image: product.image,
          selectedData,
          selectedDuration,
          orderDate: new Date().toLocaleDateString("id-ID"),
        },
      },
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="relative">
        <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      <div className="bg-white rounded-t-3xl -mt-6 relative z-10 px-6 pt-6 pb-8">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h1 className="text-2xl font-bold mb-1">{product.name}</h1>
            <p className="text-gray-500 text-sm">Region {product.region}</p>
          </div>

          <p className="text-blue-600 font-bold text-2xl">
            Rp{product.price.toLocaleString("id-ID")}
          </p>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
            <path
              fillRule="evenodd"
              d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-sm text-gray-700 font-medium">{product.type}</span>
        </div>

        <div className="bg-gray-50 rounded-2xl p-5 mb-6">
          <p className="font-bold text-gray-900 mb-2">Cakupan negara</p>
          <p className="text-gray-700">{product.country}</p>
        </div>


        <p className="font-bold text-gray-900 mb-3">Ukuran Data</p>
        <div className="flex gap-3 mb-6 flex-wrap">
          {product.dataOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSelectedData(opt.value)}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                selectedData === opt.value ? "bg-blue-700 text-white shadow-lg" : "bg-gray-100 text-gray-600"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <p className="font-bold text-gray-900 mb-3">Pilih Jumlah Hari</p>
        <div className="flex gap-3 mb-6 flex-wrap">
          {product.durationOptions.map((day) => (
            <button
              key={day.value}
              onClick={() => setSelectedDuration(day.value)}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                selectedDuration === day.value ? "bg-blue-700 text-white shadow-lg" : "bg-gray-100 text-gray-600"
              }`}
            >
              {day.label}
            </button>
          ))}
        </div>

        <p className="font-bold text-gray-900 mb-3">Deskripsi</p>
        <ul className="space-y-2 text-gray-700 text-sm mb-6">
          {product.description.map((item, idx) => (
            <li key={idx} className="flex items-start">
              <span className="text-blue-600 mr-2 mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-white p-4 border-t shadow-lg">
        <button
          onClick={handleOrder}
          className="w-full bg-[#3d3d8e] text-white font-bold py-4 rounded-full text-lg"
        >
          Pesan Sekarang
        </button>
      </div>
    </div>
  )
}

export function OrderDetail() {
  const navigate = useNavigate()
  const location = useLocation()

  const orderData = location.state?.orderData ?? null;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
  })

  useEffect(() => {
  if (orderData === undefined) return; 
  if (!orderData) navigate("/");
}, [orderData, navigate]);


  const handleSubmit = (e) => {
    e.preventDefault()

    navigate("/payment", {
      state: {
        orderData: {
          ...orderData,
          customerData: formData,
        },
      },
    })
  }

  if (!orderData) return <div />

  return (
    <div className="min-h-screen bg-[#3d3d8e]">
      <div className="bg-[#3d3d8e] text-white p-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-xl font-bold">Detail Pemesan</h1>
          </div>
          
          <div className="flex items-center">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
              <span className="text-[#3d3d8e] font-semibold">1</span>
            </div>
              
            </div>
              <div className="h-1 w-5 bg-[#99A0FF]"></div>
            <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">2</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-t-3xl mt-6 p-6 min-h-screen">
        <div className="mb-8">
          <h2 className="font-bold text-xl text-gray-900 mb-4">Ringkasan Paket</h2>

          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span className="text-gray-500">Paket Terpilih</span>
              <span className="font-semibold">{orderData.name}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Data Tersedia</span>
              <span className="font-semibold">{orderData.selectedData}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Tanggal Pesanan</span>
              <span className="font-semibold">{orderData.orderDate}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Jumlah</span>
              <span className="font-semibold">1</span>
              </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
      <h2 className="font-bold text-xl text-gray-900 mb-4">Data Pelanggan</h2>

      <div className="space-y-4 mb-32">
        <div>
          <label className="block text-gray-900 mb-2 font-medium">Nama</label>
          <input
            type="text"
            placeholder="Masukan Nama Pelanggan"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
            required
          />
        </div>

        <div>
          <label className="block text-gray-900 mb-2 font-medium">Alamat Email</label>
          <input
            type="email"
            placeholder="Masukan Email Pelanggan"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
            required
          />
        </div>

        <div>
          <label className="block text-gray-900 mb-2 font-medium">Nomor Whatsapp</label>
          <input
            type="tel"
            placeholder="Masukan Nomor HP Pelanggan"
            value={formData.whatsapp}
            onChange={(e) => {
              const onlyNums = e.target.value.replace(/\D/g, ""); 
              setFormData({ ...formData, whatsapp: onlyNums });
            }}
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
            required
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg">
        <button
          type="submit"
          className="w-full bg-[#3d3d8e] text-white font-bold py-4 rounded-full text-lg hover:bg-blue-800 transition-colors shadow-lg"
        >
          Lanjutkan
        </button>
      </div>
    </form>
      </div>
    </div>
  )
}

export function PaymentMethod() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderData } = location.state || {};


  const packagePrice = orderData?.price || 0;
  const serviceFee = 500;
  const totalPrice = packagePrice + serviceFee;

  const [selectedMethod, setSelectedMethod] = useState('');
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    bankName: '',
    accountNumber: '',
    ewalletPhone: ''
  });

  const paymentMethods = [
    { id: 'saldo', name: 'Saldo', icon: Wallet, description: 'Rp200.000', balance: 200000 },
    { id: 'va_bca', name: 'VA BCA', icon: Building2, description: 'Virtual Account BCA' },
    { id: 'va_mandiri', name: 'VA Mandiri', icon: Building2, description: 'Virtual Account Mandiri' },
    { id: 'va_bri', name: 'VA BRI', icon: Building2, description: 'Virtual Account BRI' }
  ];

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Pesanan Tidak Ditemukan</h2>
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-700"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  const handlePaymentSubmit = (e) => {
    e.preventDefault();

    if (!selectedMethod) {
      alert('Silakan pilih metode pembayaran');
      return;
    }


    if (selectedMethod === 'saldo') {
      const saldoMethod = paymentMethods.find(m => m.id === 'saldo');
      if (saldoMethod && saldoMethod.balance < totalPrice) {
        alert('Saldo tidak mencukupi');
        return;
      }
    }


    if (selectedMethod.startsWith('va_')) {
      if (!paymentDetails.accountNumber) {
        alert('Mohon masukkan nomor virtual account');
        return;
      }
    }

    const invoiceData = {
      ...orderData,
      price: packagePrice,
      serviceFee: serviceFee,
      total: totalPrice,
      paymentMethod: paymentMethods.find(m => m.id === selectedMethod)?.name || selectedMethod,
      paymentDetails,
      paymentDate: new Date().toISOString(),
      status: 'Paid'
    };

    navigate('/invoice', { state: { invoiceData } });
  };

  const renderPaymentForm = () => {
    if (selectedMethod === 'saldo') {
      const saldoMethod = paymentMethods.find(m => m.id === 'saldo');
      const isBalanceSufficient = saldoMethod && saldoMethod.balance >= totalPrice;
      
      return (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Saldo Tersedia</span>
            <span className="font-semibold text-lg">Rp {saldoMethod?.balance.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Total Pembayaran</span>
            <span className="font-semibold text-lg">Rp {totalPrice.toLocaleString('id-ID')}</span>
          </div>
          {!isBalanceSufficient && (
            <div className="mt-3 text-sm text-red-600">
              ⚠️ Saldo tidak mencukupi
            </div>
          )}
        </div>
      );
    }

    if (selectedMethod.startsWith('va_')) {
      return (
        <div className="space-y-4 mt-6">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">
              Nomor Virtual Account akan digenerate setelah konfirmasi pembayaran
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nomor Telepon (untuk konfirmasi)
            </label>
            <input
              type="tel"
              placeholder="08xxxxxxxxxx"
              value={paymentDetails.accountNumber}
              onChange={(e) => setPaymentDetails({ ...paymentDetails, accountNumber: e.target.value.replace(/\D/g, '') })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-[#3d3d8e]">
      <div className="bg-[#3d3d8e] text-white p-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-xl font-bold">Metode Pembayaran</h1>
          </div>
          
          <div className="flex items-center">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#3d3d8e] font-semibold">✓</span>
            </div>
            <div className="h-1 w-5 bg-white"></div>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#3d3d8e] font-semibold">2</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-t-3xl mt-6 p-6 min-h-screen">
        <form onSubmit={handlePaymentSubmit}>
          <div className="mb-6">
            <h2 className="font-bold text-xl text-gray-900 mb-4">Ringkasan Paket</h2>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between">
                <span className="text-gray-500">Paket Terpilih</span>
                <span className="font-semibold">{orderData.name}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Data Tersedia</span>
                <span className="font-semibold">{orderData.selectedData}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Tanggal Pesanan</span>
                <span className="font-semibold">{orderData.orderDate}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Jumlah</span>
                <span className="font-semibold">1</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="font-bold text-xl text-gray-900 mb-4">Pilih Metode Pembayaran</h2>

            <div className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <div
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedMethod === method.id
                        ? 'border-[#3d3d8e] bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        selectedMethod === method.id ? 'bg-[#3d3d8e]' : 'bg-gray-100'
                      }`}>
                        <Icon className={`w-5 h-5 ${selectedMethod === method.id ? 'text-white' : 'text-gray-400'}`} />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{method.name}</div>
                        <div className="text-sm text-gray-500">{method.description}</div>
                      </div>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedMethod === method.id
                        ? 'border-[#3d3d8e] bg-[#3d3d8e]'
                        : 'border-gray-300'
                    }`}>
                      {selectedMethod === method.id && (
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {renderPaymentForm()}
          </div>


          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
            <div className="max-w-3xl mx-auto space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Harga</span>
                <span className="font-medium">Rp{packagePrice.toLocaleString('id-ID')}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Biaya Layanan</span>
                <span className="font-medium">Rp{serviceFee.toLocaleString('id-ID')}</span>
              </div>

              <div className="flex justify-between text-lg font-bold border-t pt-2">
                <span>Total</span>
                <span className="text-[#3d3d8e]">Rp{totalPrice.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#3d3d8e] text-white font-bold py-4 rounded-full text-lg hover:bg-blue-800 transition-colors shadow-lg"
            >
              Lanjutkan
            </button>
          </div>


          <div className="h-48"></div>
        </form>
      </div>
    </div>
  );
}

export function Invoice() {
  const navigate = useNavigate();
  const location = useLocation();
  const [copied, setCopied] = useState(false);
  const [invoiceNumber] = useState(() => location.state?.invoiceData?.invoiceNumber || `INV-${Date.now().toString().slice(-12)}`);
  const [refNumber] = useState(() => location.state?.invoiceData?.refNumber || Date.now().toString().padStart(13, '0'));

  const invoiceData = location.state?.invoiceData || null;


  if (!invoiceData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Invoice Tidak Ditemukan
          </h2>
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:text-blue-700"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  const safeCustomer = invoiceData.customerData || invoiceData.customerInfo || {};
  const orderInfo = invoiceData.orderData || invoiceData;

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  const formatTime = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }) + " WIB";
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(invoiceNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalAmount = invoiceData.total || (invoiceData.price + (invoiceData.serviceFee || 0));

  return (
    <div className="min-h-screen bg-[#3d3d8e] print:bg-white">
      <div className="bg-[#3d3d8e] text-white p-4 print:hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/")} className="p-1">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-xl font-semibold">Invoice</h1>
          </div>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#3d3d8e] font-semibold">✓</span>
            </div>
            <div className="h-1 w-5 bg-white"></div>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#3d3d8e] font-semibold">✓</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pb-6 print:px-0">
        <div className="bg-white rounded-3xl shadow-lg p-8 mt-4 print:mt-0 print:rounded-none print:shadow-none">
          
          <div className="w-20 h-20 bg-green-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg print:hidden">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 className="text-4xl font-bold text-[#3d3d8e] mb-4 text-center">
            Rp{totalAmount.toLocaleString("id-ID")}
          </h2>

          <div className="flex items-center justify-center gap-2 mb-8">
            <p className="text-gray-600 text-sm">No. {invoiceNumber}</p>
            <button 
              onClick={handleCopy}
              className="text-[#3d3d8e] hover:text-blue-700 print:hidden"
            >
              {copied ? (
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </button>
          </div>


          <div className="space-y-3 mb-6 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Status</span>
              <span className="px-4 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                {invoiceData.status || "Berhasil"}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">No. Ref</span>
              <span className="font-medium text-gray-900">{refNumber}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Tgl Transaksi</span>
              <span className="font-medium text-gray-900">
                {formatDate(invoiceData.paymentDate || new Date())}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Waktu Transaksi</span>
              <span className="font-medium text-gray-900">
                {formatTime(invoiceData.paymentDate || new Date())}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Metode pembayaran</span>
              <span className="font-medium text-gray-900">{invoiceData.paymentMethod || "Saldo"}</span>
            </div>
          </div>


          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Detail Transaksi</h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Produk</span>
                <span className="font-medium text-gray-900 text-right">{orderInfo.name || "-"}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Data Tersedia</span>
                <span className="font-medium text-gray-900">{orderInfo.selectedData || "-"}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Durasi</span>
                <span className="font-medium text-gray-900">{orderInfo.selectedDuration ? `${orderInfo.selectedDuration} Hari` : "-"}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Jumlah</span>
                <span className="font-medium text-gray-900">1</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Nama Pelanggan</span>
                <span className="font-medium text-gray-900">{safeCustomer.name || "-"}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Nomor Whatsapp</span>
                <span className="font-medium text-gray-900">
                  {safeCustomer.whatsapp ? `******${safeCustomer.whatsapp.slice(-4)}` : "-"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Email</span>
                <span className="font-medium text-gray-900 text-right break-all">
                  {safeCustomer.email ? `*******${safeCustomer.email.split('@')[1]}` : "-"}
                </span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm text-gray-700">
              <p>Kami akan segera mengirimkan kode QR eSIM ke email Anda. Cek inbox (atau folder spam) ya!</p>
            </div>
          </div>


          <div className="border-t mt-6 pt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Detail Pembayaran</h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Harga</span>
                <span className="font-medium text-gray-900">
                  Rp{(invoiceData.price || 0).toLocaleString("id-ID")}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Biaya Transaksi</span>
                <span className="font-medium text-gray-900">
                  Rp{(invoiceData.serviceFee || 0).toLocaleString("id-ID")}
                </span>
              </div>

              <div className="flex justify-between pt-3 border-t">
                <span className="text-gray-900 font-bold">Total</span>
                <span className="font-bold text-[#3d3d8e] text-lg">
                  Rp{totalAmount.toLocaleString("id-ID")}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-60 text-center">
        <button
          onClick={() => navigate("/")}
          className="w-full  bg-[#3d3d8e] text-white py-4 rounded-2xl font-semibold text-lg shadow-xl hover:bg-indigo-700 transition-colors print:hidden"
        >
          Selesai
        </button>
        </div>
        </div>
      </div>

      <style>{`
        @media print {
          body { 
            background: white !important; 
            padding: 0 !important;
            margin: 0 !important;
          }
          .print\\:hidden { 
            display: none !important; 
          }
          .print\\:rounded-none {
            border-radius: 0 !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          .print\\:bg-white {
            background-color: white !important;
          }
          .print\\:px-0 {
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .print\\:mt-0 {
            margin-top: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}


export default {
  ProductList,
  ProductDetail,
  OrderDetail,
  PaymentMethod,
  Invoice,
}
