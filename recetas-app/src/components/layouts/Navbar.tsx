"use client";

import Link from "next/link";
import { UserIcon, HomeIcon, MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import React, { useState } from 'react';

export default function Navbar() {
    const [search, setSearch] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openProfileMenu, setOpenProfileMenu] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Aquí puedes implementar la lógica de búsqueda
        console.log('Buscando:', search);
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-b from-[#EFC69B] to-[#AF1B3F] shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center justify-between h-20 gap-6">
                    {/* Logo/Título */}
                    <h1 className="text-xl xl:text-2xl font-bold text-white italic whitespace-nowrap">
                        Recetario Comunitario
                    </h1>

                    {/* Links de navegación */}
                    <div className="flex items-center gap-8">
                        <Link 
                            href="/home" 
                            className="flex items-center gap-2 text-white hover:text-yellow-200 transition-colors"
                            aria-label="Inicio"
                        >
                            <HomeIcon className="h-5 w-5" />
                            <span className="font-medium">Inicio</span>
                        </Link>
                        
                        <Link 
                            href="/recetas" 
                            className="text-white hover:text-yellow-200 transition-colors font-medium"
                        >
                            Recetas
                        </Link>
                        
                        <Link 
                            href="/ingredientes" 
                            className="text-white hover:text-yellow-200 transition-colors font-medium"
                        >
                            Ingredientes
                        </Link>
                        
                        <Link 
                            href="/comentarios" 
                            className="text-white hover:text-yellow-200 transition-colors font-medium"
                        >
                            Comentarios
                        </Link>
                    </div>

                    {/* Buscador */}
                    <form onSubmit={handleSearch} className="flex items-center gap-2">
                        <div className="relative">
                            <input 
                                type="text" 
                                placeholder="Buscar recetas..." 
                                value={search} 
                                onChange={e => setSearch(e.target.value)}
                                className="bg-white h-10 w-56 xl:w-64 px-4 pr-10 text-sm text-gray-800 border-2 border-transparent focus:border-yellow-300 rounded-lg outline-none transition-all"
                                aria-label="Buscar recetas"
                            />
                            <button 
                                type="submit" 
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                aria-label="Buscar"
                            >
                                <MagnifyingGlassIcon className="h-5 w-5" />
                            </button>
                        </div>
                    </form>

                    {/* menu perfil computadora */}
                    <div className="relative">
                        <button
                            onClick={() => setOpenProfileMenu(!openProfileMenu)}
                            className="flex items-center gap-2 text-white hover:text-yellow-200 transition-colors"
                            aria-label="Perfil de usuario"
                            aria-expanded={openProfileMenu}
                        >
                            <UserIcon className="h-5 w-5" />
                            <span className="font-medium">Perfil</span>
                        </button>

                        {openProfileMenu && (
                            <div className="absolute left-0 mt-2 w-40 bg-white rounded-lg shadow-lg py-2 z-50">
                            <Link
                                href="/profile"
                                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                                onClick={() => setOpenProfileMenu(false)}
                            >
                                Ver Perfil
                            </Link>
                            <button
                                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                                onClick={() => {
                                setOpenProfileMenu(false);
                                console.log("Cerrar sesión");
                                // Falta lógica de logout aqui 
                                }}
                            >
                                Cerrar sesión
                            </button>
                            </div>
                        )}
                    </div>

                </div>

                {/* Mobile Navigation */}
                <div className="lg:hidden flex items-center justify-between h-16">
                    {/* Logo móvil */}
                    <h1 className="text-lg font-bold text-white italic">
                        Recetario
                    </h1>

                    {/* Botón menú hamburguesa */}
                    <button 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="text-white p-2"
                        aria-label="Menú"
                    >
                        {mobileMenuOpen ? (
                            <XMarkIcon className="h-6 w-6" />
                        ) : (
                            <Bars3Icon className="h-6 w-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden pb-4 space-y-3">
                        {/* Buscador móvil */}
                        <form onSubmit={handleSearch} className="px-2">
                            <div className="relative">
                                <input 
                                    type="text" 
                                    placeholder="Buscar recetas..." 
                                    value={search} 
                                    onChange={e => setSearch(e.target.value)}
                                    className="bg-white h-10 w-full px-4 pr-10 text-sm text-gray-800 rounded-lg outline-none"
                                    aria-label="Buscar recetas"
                                />
                                <button 
                                    type="submit" 
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
                                    aria-label="Buscar"
                                >
                                    <MagnifyingGlassIcon className="h-5 w-5" />
                                </button>
                            </div>
                        </form>

                        {/* Links móvil */}
                        <div className="space-y-2 px-2">
                            <Link 
                                href="/home" 
                                className="flex items-center gap-3 text-white hover:bg-white/10 p-3 rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <HomeIcon className="h-5 w-5" />
                                <span className="font-medium">Inicio</span>
                            </Link>
                            
                            <Link 
                                href="/recetas" 
                                className="block text-white hover:bg-white/10 p-3 rounded-lg transition-colors font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Recetas
                            </Link>
                            
                            <Link 
                                href="/ingredientes" 
                                className="block text-white hover:bg-white/10 p-3 rounded-lg transition-colors font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Ingredientes
                            </Link>
                            
                            <Link 
                                href="/comentarios" 
                                className="block text-white hover:bg-white/10 p-3 rounded-lg transition-colors font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Comentarios
                            </Link>
                    
                            {/* Menú perfil móvil */}
                            <button 
                                className="flex items-center gap-3 text-white hover:bg-white/10 p-3 rounded-lg transition-colors"
                                onClick={() => setOpenProfileMenu(true)}
                            >
                                <UserIcon className="h-5 w-5" />
                                <span className="font-medium">Perfil</span>
                            </button>
                            {openProfileMenu && (
                                <div className="absolute left-10 mt-2 w-40 bg-white rounded-lg shadow-lg py-2">
                                <Link
                                    href="/profile"
                                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                                    onClick={() => setOpenProfileMenu(false)}
                                >
                                    Ver Perfil
                                </Link>
                                <button
                                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                                    onClick={() => {
                                    setOpenProfileMenu(false);
                                    console.log("Cerrar sesión");
                                    // Aquí iría tu lógica de logout
                                    }}
                                >
                                    Cerrar sesión
                                </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}