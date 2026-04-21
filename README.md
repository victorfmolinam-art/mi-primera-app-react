# Mi Primera Aplicación en React

## Descripción
Este proyecto corresponde a mi primera aplicación desarrollada con React utilizando Vite.  
La aplicación permite cambiar entre **modo claro y modo oscuro**, modificando los colores de la pantalla completa para asegurar una correcta lectura del contenido.

El objetivo principal de este trabajo fue aprender desde cero cómo funciona React, entendiendo el uso de estado (`useState`) y la interacción del usuario mediante un botón.

---

## Tecnologías utilizadas
- React
- Vite
- JavaScript
- CSS

---

## Funcionamiento de la aplicación
La aplicación utiliza un estado llamado `darkMode` para controlar el tema visual.

- Cuando `darkMode` es `false`, la aplicación se muestra en **modo claro**.
- Al presionar el botón **“Cambiar tema”**, el estado cambia a `true` y la aplicación pasa a **modo oscuro**.
- El cambio de estado modifica dinámicamente una clase CSS (`light` o `dark`) aplicada al contenedor principal, lo que permite cambiar el fondo y los colores del texto de toda la pantalla.

Esta parte fue la más compleja del desarrollo, ya que inicialmente solo cambiaba el texto. Luego de entender cómo aplicar clases CSS según el estado, se logró el cambio visual completo del tema.

---

## Ejecución del proyecto
Para ejecutar el proyecto en forma local:

1. Instalar las dependencias:
npm install
2. Iniciar el servidor de desarrollo:
npm run dev
3. Abrir el navegador en:
http://localhost:5173

## Reflexión personal
Este trabajo representó un proceso real de aprendizaje desde cero.  
Fue necesario comprender la estructura de un proyecto React, el uso del archivo `App.jsx`, el manejo de estado y la relación entre React y los estilos CSS.

Si bien soy principiante en React, logré desarrollar una aplicación funcional que cumple con los requisitos solicitados, demostrando comprensión básica de componentes, estado e interactividad.