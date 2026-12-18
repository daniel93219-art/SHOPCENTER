-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 19-11-2026 a las 14:44:12
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `shopcenter`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `descripcion` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`id`, `nombre`, `descripcion`) VALUES
(1, 'Gaseosas', 'Bebidas carbonatadas azucaradas');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_escaneo`
--

CREATE TABLE `detalle_escaneo` (
  `id` int(11) NOT NULL,
  `escaneo_id` int(11) DEFAULT NULL,
  `producto_id` int(11) DEFAULT NULL,
  `cantidad_detectada` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `escaneos`
--

CREATE TABLE `escaneos` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) DEFAULT NULL,
  `imagen_path` varchar(255) DEFAULT NULL,
  `estado` enum('PENDIENTE','CONFIRMADO','CANCELADO') DEFAULT NULL,
  `fecha_escaneo` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `historial_escaneos`
--

CREATE TABLE `historial_escaneos` (
  `id` int(11) NOT NULL,
  `fecha` datetime DEFAULT current_timestamp(),
  `producto` varchar(100) DEFAULT NULL,
  `cantidad` int(11) DEFAULT NULL,
  `estado` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `historial_escaneos`
--

INSERT INTO `historial_escaneos` (`id`, `fecha`, `producto`, `cantidad`, `estado`) VALUES
(1, '2026-11-16 02:15:16', 'Coca-Cola 500ml', 0, 'CANCELADO'),
(2, '2026-11-16 02:28:12', 'Coca-Cola 500ml', 0, 'CANCELADO'),
(3, '2026-11-16 02:28:31', 'Coca-Cola 500ml', 0, 'CANCELADO'),
(4, '2026-11-16 03:27:03', 'Coca-Cola 500ml', 1, 'CONFIRMADO'),
(5, '2026-11-16 03:28:52', 'Objeto Desconocido', 0, 'CANCELADO'),
(6, '2026-11-16 03:29:33', 'Objeto Desconocido', 0, 'CANCELADO'),
(7, '2026-11-16 03:31:01', 'Objeto Desconocido', 0, 'CANCELADO'),
(8, '2026-11-16 03:31:30', 'Coca-Cola 500ml', 1, 'CONFIRMADO'),
(9, '2026-11-16 03:33:25', 'Objeto Desconocido', 0, 'CANCELADO'),
(10, '2026-11-16 03:33:36', 'Coca-Cola 500ml', 1, 'CONFIRMADO'),
(11, '2026-11-16 04:18:55', 'Objeto Desconocido', 0, 'CANCELADO');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `categoria_id` int(11) DEFAULT NULL,
  `nombre` varchar(150) DEFAULT NULL,
  `sku` varchar(50) DEFAULT NULL,
  `stock_actual` int(11) DEFAULT NULL,
  `unidades_por_paquete` int(11) DEFAULT NULL,
  `etiqueta_yolo` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `categoria_id`, `nombre`, `sku`, `stock_actual`, `unidades_por_paquete`, `etiqueta_yolo`) VALUES
(1, 1, 'Coca-Cola 500ml', 'CC-500-PET', 0, 1, 'coca_cola_500ml'),
(2, NULL, 'Coca-Cola 500ml', 'CC-500-YOLO', 3, NULL, 'Coca-Cola 500ml');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `roles`
--

CREATE TABLE `roles` (
  `id` int(11) NOT NULL,
  `nombre` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `roles`
--

INSERT INTO `roles` (`id`, `nombre`) VALUES
(1, 'Administrador');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password_hash` varchar(255) DEFAULT NULL,
  `rol_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password_hash`, `rol_id`) VALUES
(1, 'Admin Principal', 'admin@shopcenter.com', '$2b$12$a4dpUhZNLo0iOLv7hZWpFujwTl70iRV45KGDKWDf.Vm8ZmVzu2maq', 1);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ix_categorias_id` (`id`);

--
-- Indices de la tabla `detalle_escaneo`
--
ALTER TABLE `detalle_escaneo`
  ADD PRIMARY KEY (`id`),
  ADD KEY `escaneo_id` (`escaneo_id`),
  ADD KEY `producto_id` (`producto_id`),
  ADD KEY `ix_detalle_escaneo_id` (`id`);

--
-- Indices de la tabla `escaneos`
--
ALTER TABLE `escaneos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `ix_escaneos_id` (`id`);

--
-- Indices de la tabla `historial_escaneos`
--
ALTER TABLE `historial_escaneos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ix_historial_escaneos_id` (`id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `sku` (`sku`),
  ADD UNIQUE KEY `etiqueta_yolo` (`etiqueta_yolo`),
  ADD KEY `categoria_id` (`categoria_id`),
  ADD KEY `ix_productos_id` (`id`);

--
-- Indices de la tabla `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`),
  ADD KEY `ix_roles_id` (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ix_usuarios_email` (`email`),
  ADD KEY `rol_id` (`rol_id`),
  ADD KEY `ix_usuarios_id` (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `detalle_escaneo`
--
ALTER TABLE `detalle_escaneo`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `escaneos`
--
ALTER TABLE `escaneos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `historial_escaneos`
--
ALTER TABLE `historial_escaneos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `roles`
--
ALTER TABLE `roles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `detalle_escaneo`
--
ALTER TABLE `detalle_escaneo`
  ADD CONSTRAINT `detalle_escaneo_ibfk_1` FOREIGN KEY (`escaneo_id`) REFERENCES `escaneos` (`id`),
  ADD CONSTRAINT `detalle_escaneo_ibfk_2` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`);

--
-- Filtros para la tabla `escaneos`
--
ALTER TABLE `escaneos`
  ADD CONSTRAINT `escaneos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`);

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `productos_ibfk_1` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`);

--
-- Filtros para la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`rol_id`) REFERENCES `roles` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
