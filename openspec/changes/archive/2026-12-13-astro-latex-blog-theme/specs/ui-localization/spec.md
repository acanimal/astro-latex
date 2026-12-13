# Spec Delta

## Purpose

Mostrar los textos propios de la interfaz y las fechas en el idioma elegido para el sitio, con español e inglés disponibles.

## ADDED Requirements

### Requirement: Idioma configurable
La configuración del sitio SHALL permitir elegir el idioma de la interfaz entre español (`es`, valor por defecto) e inglés (`en`); el cambio MUST aplicarse a todo el sitio modificando un único valor.

#### Scenario: Valor por defecto
- **WHEN** no se modifica la configuración de idioma
- **THEN** la interfaz se muestra en español

#### Scenario: Cambio a inglés
- **WHEN** se configura el idioma `en` y se reconstruye el sitio
- **THEN** rótulos como "Índice", "Resumen", "Etiquetas" y "Demostración" pasan a "Contents", "Abstract", "Tags" y "Proof"

### Requirement: Textos de interfaz centralizados
Todos los textos fijos de la interfaz SHALL obtenerse de un único catálogo de traducciones, de modo que añadir un idioma consista en añadir sus entradas al catálogo.

#### Scenario: Clave sin traducir
- **WHEN** un idioma añadido carece de alguna entrada
- **THEN** la comprobación de tipos del proyecto falla indicando la clave ausente

### Requirement: Fechas e idioma del documento
Las fechas SHALL formatearse según el idioma configurado y el documento HTML MUST declarar ese idioma para que la división silábica y los lectores de pantalla lo usen.

#### Scenario: Fecha en español
- **WHEN** un post tiene `pubDate: 2026-12-12` y el idioma es `es`
- **THEN** la fecha se muestra como "12 de diciembre de 2026" y `<html lang="es">`
