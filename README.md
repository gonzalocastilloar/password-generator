# Password Generator for VS Code

Extensión liviana y ultra segura para Visual Studio Code que te permite generar contraseñas y tokens alfanuméricos únicos de forma instantánea, enviándolos directamente a tu portapapeles sin configuraciones complejas.

_A lightweight and secure extension for Visual Studio Code to instantly generate unique alphanumeric passwords and tokens directly to your clipboard._

---

## 🚀 Características / Features

- **Seguridad Criptográfica Nativa:** Utiliza el módulo de entropía del sistema operativo (`crypto`), garantizando identificadores matemáticamente imposibles de duplicar.
- **Sin caracteres especiales:** Genera cadenas alfanuméricas puras (`a-z`, `A-Z`, `0-9`), ideales para bases de datos, tokens de API o contraseñas limpias.
- **Tamaño Dinámico:** Controla la longitud exacta de tu código entre 5 y 100 caracteres mediante una cómoda barra de entrada integrada.
- **Historial de Copiado:** Comando dedicado para recuperar y volver a copiar el último token generado si lo necesitas de nuevo.
- **Sin dependencias externas:** Código nativo eficiente que no ralentiza tu entorno de desarrollo.

---

## 🛠️ Cómo Usar / How to Use

### 1. Generar nueva contraseña (Generate new password)

1. Abre la paleta de comandos presionando `Ctrl + Shift + P` (Windows/Linux) o `Cmd + Shift + P` (macOS).
2. Escribe y selecciona: `Password Generator: Nueva contraseña`.
3. Introduce la longitud deseada (ej. `32`) y presiona `Enter` (deja vacío para usar 20 por defecto).
4. **¡Listo!** El código se copiará automáticamente a tu portapapeles y verás una notificación de éxito.

### 2. Copiar último código (Copy last generated)

1. Abre la paleta de comandos (`Ctrl + Shift + P` / `Cmd + Shift + P`).
2. Selecciona: `Password Generator: Copiar última contraseña generada`.

---

## ⌨️ Atajos Sugeridos / Recommended Keybindings

Para maximizar tu productividad, puedes asignar atajos de teclado abriendo tu configuración de comandos de VS Code (`keybindings.json`) y agregando tus combinaciones favoritas:

```json
[
  {
    "key": "ctrl+alt+p",
    "command": "password-generator-for-vscode.createPassword",
    "when": "editorTextFocus"
  }
]
```

---

## 📝 Requisitos / Requirements

- **Visual Studio Code** `v1.101.0` o superior.

---

## 📦 Tecnologías Utilizadas / Technologies

- JavaScript (ES6+)
- Node.js Criptografía Nativa (`crypto`)
- VS Code Extensibility API

---

## 👨‍💻 Autor / Author

Desarrollado con ❤️ por **Gonzalo Castillo**.

- **GitHub:** [@gonzalocastilloar](https://github.com/gonzalocastilloar)
- **Contacto:** gonzalocastilloar@gmail.com
- **Tel:** +54 9 3564 565969.

---

## 📄 Licencia / License

Este proyecto está bajo la Licencia **MIT**. Consulta el archivo `LICENSE` para obtener más detalles.
