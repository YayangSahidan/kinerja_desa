'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { vehicles } from '@/data/vehicles';
import { VehicleType } from '@/types/vehicle';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<VehicleType | 'all'>('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const locations = useMemo(() => {
    const uniqueLocations = Array.from(new Set(vehicles.map(v => v.location)));
    return ['all', ...uniqueLocations];
  }, []);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter(vehicle => {
      const matchesSearch = vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          vehicle.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || vehicle.type === selectedType;
      const matchesLocation = selectedLocation === 'all' || vehicle.location === selectedLocation;
      
      return matchesSearch && matchesType && matchesLocation && vehicle.available;
    });
  }, [searchQuery, selectedType, selectedLocation]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              RentKendaraan
            </h1>
            <div className="flex gap-4">
              <button className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Masuk
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">
                Daftar
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Sewa Kendaraan
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Mudah & Terpercaya
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Motor, mobil, atau dengan supir? Semua ada di sini. Booking sekarang dan nikmati perjalanan Anda!
            </p>
          </div>

          {/* Search & Filter */}
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cari Kendaraan
                </label>
                <input
                  type="text"
                  placeholder="Cari nama atau merk..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipe Kendaraan
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as VehicleType | 'all')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="all">Semua</option>
                  <option value="motor">Motor</option>
                  <option value="mobil">Mobil</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lokasi
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  {locations.map(loc => (
                    <option key={loc} value={loc}>
                      {loc === 'all' ? 'Semua Lokasi' : loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Listings */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Kendaraan Tersedia
            </h3>
            <span className="text-gray-600 font-medium">
              {filteredVehicles.length} kendaraan
            </span>
          </div>

          {filteredVehicles.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-500">Tidak ada kendaraan yang sesuai dengan pencarian Anda</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVehicles.map((vehicle) => (
                <Link
                  key={vehicle.id}
                  href={`/vehicle/${vehicle.id}`}
                  className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
                      {vehicle.type === 'motor' ? 'Motor' : 'Mobil'}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {vehicle.name}
                    </h4>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium w-24">Brand:</span>
                        <span>{vehicle.brand}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium w-24">Tahun:</span>
                        <span>{vehicle.year}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium w-24">Kapasitas:</span>
                        <span>{vehicle.capacity} orang</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium w-24">Transmisi:</span>
                        <span className="capitalize">{vehicle.transmission}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium w-24">Lokasi:</span>
                        <span>{vehicle.location}</span>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="text-sm text-gray-600">Tanpa Supir</span>
                        <span className="text-xl font-bold text-blue-600">
                          {formatPrice(vehicle.price)}
                          <span className="text-sm text-gray-600 font-normal">/hari</span>
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="text-sm text-gray-600">Dengan Supir</span>
                        <span className="text-lg font-bold text-purple-600">
                          {formatPrice(vehicle.priceWithDriver)}
                          <span className="text-sm text-gray-600 font-normal">/hari</span>
                        </span>
                      </div>
                    </div>

                    <button className="w-full mt-4 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all">
                      Lihat Detail
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                RentKendaraan
              </h3>
              <p className="text-gray-400">
                Platform sewa kendaraan terpercaya dengan pilihan motor dan mobil berkualitas.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Sewa Motor</li>
                <li>Sewa Mobil</li>
                <li>Sewa dengan Supir</li>
                <li>Paket Wisata</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@rentkendaraan.com</li>
                <li>Telepon: +62 812-3456-7890</li>
                <li>WhatsApp: +62 812-3456-7890</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 RentKendaraan. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
