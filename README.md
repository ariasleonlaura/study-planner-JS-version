# 📚 Study Planner

Aplicación web de planificación de objetivos de estudio desarrollada con **HTML, CSS y JavaScript Vanilla** como parte de una prueba técnica.

---

## 🚀 Descripción

Esta aplicación permite gestionar una lista de objetivos de estudio de forma dinámica.

El usuario puede:

- Añadir nuevos objetivos de estudio
- Marcar objetivos como completados
- Eliminar objetivos completados
- Eliminar todos los objetivos

Además, los datos se almacenan en el navegador mediante **localStorage**, lo que permite mantener los objetivos aunque se recargue la página.

---

## 🛠️ Tecnologías utilizadas

- HTML5 semántico
- CSS3 (Flexbox + diseño responsive)
- JavaScript Vanilla (DOM, eventos)
- Web Storage API (localStorage)

---

## 📁 Estructura del proyecto
/prueba-tecnica3
├── index.html
├── css
│ └── styles.css
└── js
  └── app.js


---

## ⚙️ Funcionalidades

### ➕ Añadir objetivos
El usuario puede escribir un objetivo de estudio y añadirlo a la lista.

### ✔️ Marcar como completado
Cada objetivo incluye un checkbox que permite marcarlo como finalizado.

### 🗑️ Eliminar objetivos completados
Elimina únicamente los objetivos marcados como completados.

### 🧹 Eliminar todos los objetivos
Limpia completamente la lista.

### 💾 Persistencia de datos
Los objetivos se guardan en `localStorage`, manteniéndose incluso tras recargar la página.

---

## 📱 Diseño responsive

La interfaz está adaptada a:

- Móviles en vertical
- Móviles en horizontal
- Escritorio

---

## 🧠 Arquitectura del proyecto

El proyecto sigue una arquitectura basada en:

- Estado centralizado en un array de objetos
- Renderizado completo del DOM desde el estado
- Eventos que modifican el estado
- Persistencia con localStorage



---

## ✨ Autor

Proyecto realizado como prueba técnica de desarrollo frontend por Laura Arias León.
