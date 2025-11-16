'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { vehicles } from '@/data/vehicles';

export default function VehicleDetail() {
  const params = useParams();
  const router = useRouter();
  const vehicleId = params.id as string;
  
  const vehicle = useMemo(() => {
    return vehicles.find(v => v.id === vehicleId);
  }, [vehicleId]);

  const [withDriver, setWithDriver] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');

  const totalDays = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = end.getTime() - start.getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, [startDate, endDate]);

  const totalPrice = useMemo(() => {
    if (!vehicle) return 0;
    const pricePerDay = withDriver ? vehicle.priceWithDriver : vehicle.price;
    return pricePerDay * totalDays;
  }, [vehicle, withDriver, totalDays]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customerName || !customerPhone || !customerEmail || !startDate || !endDate) {
      alert('Mohon lengkapi semua data!');
      return;
    }

    const bookingData = {
      vehicleId: vehicle?.id,
      vehicleName: vehicle?.name,
      customerName,
      customerPhone,
      customerEmail,
      startDate,
      endDate,
      withDriver,
      totalDays,
      totalPrice,
      createdAt: new Date().toISOString()
    };

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Booking berhasil! ID Booking: ${result.id}\n\nTotal: ${formatPrice(totalPrice)}\n\nTim kami akan menghubungi Anda segera.`);
        router.push('/');
      } else {
        alert('Booking gagal. Silakan coba lagi.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    }
  };

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Kendaraan tidak ditemukan</h2>
          <Link href="/" className="text-blue-600 hover:underline">
            Kembali ke beranda
          </Link>
        </div>
      </div>
    );
  }

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent cursor-pointer">
                RentKendaraan
              </h1>
            </Link>
            <Link
              href="/"
              className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              ← Kembali
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vehicle Details */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
              <div className="relative h-96">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full text-sm font-semibold text-blue-600">
                  {vehicle.type === 'motor' ? 'Motor' : 'Mobil'}
                </div>
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{vehicle.name}</h2>
                <p className="text-gray-600 mb-6">{vehicle.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Brand</p>
                    <p className="font-semibold text-gray-900">{vehicle.brand}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Tahun</p>
                    <p className="font-semibold text-gray-900">{vehicle.year}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Kapasitas</p>
                    <p className="font-semibold text-gray-900">{vehicle.capacity} orang</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Transmisi</p>
                    <p className="font-semibold text-gray-900 capitalize">{vehicle.transmission}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Bahan Bakar</p>
                    <p className="font-semibold text-gray-900">{vehicle.fuel}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Lokasi</p>
                    <p className="font-semibold text-gray-900">{vehicle.location}</p>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Fitur & Fasilitas</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {vehicle.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t mt-6 pt-6">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
                    <div className="flex items-baseline justify-between mb-3">
                      <span className="text-gray-700 font-medium">Tanpa Supir</span>
                      <span className="text-2xl font-bold text-blue-600">
                        {formatPrice(vehicle.price)}
                        <span className="text-sm text-gray-600 font-normal">/hari</span>
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-gray-700 font-medium">Dengan Supir</span>
                      <span className="text-2xl font-bold text-purple-600">
                        {formatPrice(vehicle.priceWithDriver)}
                        <span className="text-sm text-gray-600 font-normal">/hari</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div>
            <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-24">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Form Booking</h3>
              
              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nomor Telepon *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="08xx-xxxx-xxxx"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="email@example.com"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tanggal Mulai *
                    </label>
                    <input
                      type="date"
                      required
                      min={minDate}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tanggal Selesai *
                    </label>
                    <input
                      type="date"
                      required
                      min={startDate || minDate}
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={withDriver}
                      onChange={(e) => setWithDriver(e.target.checked)}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="ml-3 text-gray-900 font-medium">
                      Sewa dengan Supir
                      <span className="block text-sm text-gray-600 font-normal">
                        +{formatPrice(vehicle.priceWithDriver - vehicle.price)}/hari
                      </span>
                    </span>
                  </label>
                </div>

                {totalDays > 0 && (
                  <div className="bg-gray-50 p-6 rounded-xl space-y-3">
                    <div className="flex justify-between text-gray-700">
                      <span>Durasi Sewa</span>
                      <span className="font-semibold">{totalDays} hari</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Harga per Hari</span>
                      <span className="font-semibold">
                        {formatPrice(withDriver ? vehicle.priceWithDriver : vehicle.price)}
                      </span>
                    </div>
                    <div className="border-t pt-3 flex justify-between text-lg font-bold">
                      <span>Total Harga</span>
                      <span className="text-blue-600">{formatPrice(totalPrice)}</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-lg hover:shadow-xl transition-all"
                >
                  Booking Sekarang
                </button>

                <p className="text-sm text-gray-500 text-center">
                  Dengan melakukan booking, Anda menyetujui syarat dan ketentuan yang berlaku
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
